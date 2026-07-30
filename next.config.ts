import type { NextConfig } from "next";

/**
 * Security headers (pre-launch audit, 29 Jul — the app had none at all).
 *
 * Applied to every route. These four are the ones that cannot break a working
 * page: they restrict how the browser TREATS our responses rather than what the
 * page is allowed to load.
 *
 * A Content-Security-Policy is deliberately NOT here. It is the highest-value
 * header left, but this app loads Mapbox GL (which needs worker-src blob: and
 * fetches tiles from api.mapbox.com), Google Fonts, and Next's own inline
 * bootstrap scripts — a policy written blind would break the map or the booking
 * widget, and the failure mode is a blank panel rather than a loud error. It
 * needs its own pass with `Content-Security-Policy-Report-Only` first, verified
 * against the booking and checkout flows before enforcing.
 */
const securityHeaders = [
  // HTTPS only, including subdomains, once the browser has seen this once.
  // Safe here because the site is served over HTTPS on a custom domain; it
  // would strand a plain-http host, which we do not have.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  // Stop the browser second-guessing our Content-Type (the classic
  // "user-uploaded .jpg is really a script" vector — this app takes licence and
  // insurance uploads).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Don't leak booking URLs (which carry ids) to third parties in Referer.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Clickjacking: nothing here is meant to be framed. Stripe Checkout is a
  // top-level redirect, not an embed, so this does not touch payments.
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  // Features this app never uses. Geolocation stays available to our own
  // origin — the map picker offers "use my location".
  { key: "Permissions-Policy", value: "camera=(), microphone=(), payment=(), usb=(), geolocation=(self)" },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fybttmzdmfyrzpzgikdn.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;
