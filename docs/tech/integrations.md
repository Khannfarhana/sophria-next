# SophRia — External Integrations & Accounts

This document lists every external service, account, and integration used by the SophRia Limousine Services platform. Keep this document updated whenever a service is added, changed, or removed.

> [!CAUTION]
> This document describes **where** credentials are used and **what** each service does. Never commit actual API keys or secrets to version control. All credentials must live in `.env.local` (local dev) or in the Vercel environment variable dashboard (production).

---

## 1. Supabase — Database & Auth Backend

| Detail | Value |
|---|---|
| **Project URL** | `https://fybttmzdmfyrzpzgikdn.supabase.co` |
| **Region** | `ca-central-1` (AWS Canada) |
| **Dashboard** | [supabase.com/dashboard](https://supabase.com/dashboard) |
| **Postgres Version** | 17.6 |

**What it does:**
- Hosts the primary PostgreSQL database (all 9 tables: `profiles`, `bookings`, `drivers`, `vehicles`, `payments`, `pricing_config`, `tariff_destinations`, `user_roles`, `driver_documents`)
- Enforces Row-Level Security (RLS) policies on all tables
- Hosts Supabase Storage for chauffeur documents (licences, insurance, vehicle photos)
- Issues Supabase RLS JWTs that NextAuth mints into session cookies

**Environment variables required:**
```env
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
SUPABASE_JWT_SECRET
DATABASE_URL
```

> [!WARNING]
> The `SUPABASE_SERVICE_ROLE_KEY` bypasses all RLS policies. It is `import "server-only"` and must never be exposed to the client bundle. It is only used in server actions after an in-code `requireSession(role)` auth check.

> [!IMPORTANT]
> There is **no staging environment**. `.env.local` points directly at the **production** Supabase project. Be careful when running scripts or migrations.

---

## 2. Google — OAuth Sign-In

| Detail | Value |
|---|---|
| **Console** | [console.cloud.google.com](https://console.cloud.google.com) |
| **Project** | SophRia (OAuth 2.0 Client) |
| **Callback URL (dev)** | `http://localhost:3000/api/auth/callback/google` |
| **Callback URL (prod)** | `https://limo.sophria.ca/api/auth/callback/google` |

**What it does:**
- Provides the "Sign in with Google" button on the `/auth` page
- NextAuth handles the OAuth callback and maps the Google user to a Supabase `profiles` row

**Environment variables required:**
```env
AUTH_GOOGLE_ID
AUTH_GOOGLE_SECRET
```

---

## 3. Stripe — Payments

| Detail | Value |
|---|---|
| **Dashboard** | [dashboard.stripe.com](https://dashboard.stripe.com) |
| **Mode (local dev)** | Test mode |
| **Mode (production)** | Live mode (separate live keys needed) |
| **Webhook endpoint** | `/api/stripe/webhook` |

**What it does:**
- Processes all booking payments via Stripe Checkout (hosted payment page)
- Implements a **hold-then-capture** model: funds are authorized at booking and only captured when the ride completes
- Issues partial captures and refunds on booking cancellations
- Sends signed webhook events (`checkout.session.completed`, `payment_intent.canceled`) to the app
- Stripe CLI is used locally to forward webhooks: `stripe listen --forward-to localhost:3000/api/stripe/webhook` (launched automatically by `npm run dev`)

**Environment variables required:**
```env
STRIPE_SECRET_KEY
STRIPE_WEBHOOK_SECRET
```

> [!IMPORTANT]
> The local dev keys are **test mode** keys (`sk_test_...`). Before going live, the production live-mode keys (`sk_live_...`) must be set in Vercel and the webhook secret must be regenerated for the production endpoint.

---

## 4. Mapbox — Maps, Geocoding & Routing

| Detail | Value |
|---|---|
| **Dashboard** | [account.mapbox.com](https://account.mapbox.com) |
| **Account** | `ad1tya` |

**What it does:**
- **Geocoding API** — converts user-typed addresses into coordinates
- **Directions API** — calculates driving distance and duration between pickup, stops, and dropoff
- Used both client-side (live route preview on the booking map) and server-side (authoritative distance calculation in `createBookingAction`)

**Environment variables required:**
```env
NEXT_PUBLIC_MAPBOX_TOKEN
```

> [!NOTE]
> The `NEXT_PUBLIC_` prefix means this token is exposed to the browser bundle. Restrict the token's allowed URLs in the Mapbox dashboard to your production domain (`limo.sophria.ca`) to prevent abuse.

---

## 5. Resend — Transactional Email

| Detail | Value |
|---|---|
| **Dashboard** | [resend.com](https://resend.com) |
| **Sending domain** | `limo.sophria.ca` |
| **From address** | `no-mails@limo.sophria.ca` |
| **Admin notifications go to** | `testankitkush@gmail.com` (set via `ADMIN_EMAIL`) |

**What it does:**
- Sends all transactional emails (booking created, confirmed, driver assigned, ride completed, cancellations, payment alerts)
- Uses fire-and-forget `after()` so email failures never block an action
- Supports HTML templates defined in `src/lib/mailer/templates.ts`

**Environment variables required:**
```env
RESEND_API_KEY
SMTP_FROM
ADMIN_EMAIL
```

> [!NOTE]
> Resend uses a **live API key** even in local development. Test bookings created locally will send real emails to the admin address. Use the `npm run test-mail` script to verify email delivery without creating a booking.

---

## 6. Vercel — Hosting & Deployment

| Detail | Value |
|---|---|
| **Dashboard** | [vercel.com](https://vercel.com) |
| **Account** | Client's Vercel account |
| **Production URL** | `https://limo.sophria.ca` |
| **Deploy trigger** | Merge to `main` branch |

**What it does:**
- Hosts the Next.js application (App Router, Turbopack)
- Manages environment variables for production (set in the Vercel project settings)
- Handles automatic deployments on push to `main`
- Provides Edge Network for static assets

> [!IMPORTANT]
> All production environment variables (Supabase, Stripe live keys, Mapbox, Resend, NextAuth secret) must be configured in the **Vercel project settings**, not in a committed `.env.local` file.

---

## 7. NextAuth — Authentication Session Management

| Detail | Value |
|---|---|
| **Package** | `next-auth@^5.0.0-beta.31` |
| **Callback route** | `/api/auth/[...nextauth]` |

**What it does:**
- Manages user sessions via encrypted HTTP-only cookies
- Handles Google OAuth callbacks and email/password credential sign-in
- Mints Supabase RLS JWTs (1-day TTL) embedded in the session
- Re-reads user roles from `user_roles` table on a 60-second TTL to propagate permission changes without requiring re-login

**Environment variables required:**
```env
NEXTAUTH_URL
NEXTAUTH_SECRET
```

---

## 8. GTAA Tariff (Data, not API)

| Detail | Value |
|---|---|
| **Source** | Official GTAA (Greater Toronto Airports Authority) rate card, February 2024 |

**What it does:**
- The 136 fixed airport tariff destinations (e.g., Barrie $194, Guelph $162) are seeded directly into the `tariff_destinations` table from the official GTAA card
- No API call is made at runtime — this is static data that lives in the database
- The tariff data must be manually updated whenever GTAA publishes a new rate card

---

## Summary Table

| Service | Purpose | Dashboard |
|---|---|---|
| **Supabase** | Database, RLS, Storage, JWT | supabase.com/dashboard |
| **Google OAuth** | Sign-in | console.cloud.google.com |
| **Stripe** | Payments, hold & capture | dashboard.stripe.com |
| **Mapbox** | Maps, geocoding, routing | account.mapbox.com |
| **Resend** | Transactional email | resend.com |
| **Vercel** | Hosting & deployment | vercel.com |
| **NextAuth** | Session management | (library, no external dashboard) |
| **GTAA Tariff** | Airport pricing data | (static data, no API) |
