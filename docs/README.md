# SophRia Rides Documentation

This directory contains the documentation for the SophRia Limousine Services platform. The documents are organized logically by their target audience and purpose.

## 📖 Guides
For business operators, dispatch teams, and platform users.
- [Platform Operating Manual](guides/platform-operating-manual.html): A comprehensive overview of how the platform works end-to-end, covering the booking flow, payment holds, cancellation policies, pricing configuration, and how customers and chauffeurs use the app.

## 🛠 Tech
For developers and engineers working on the codebase.
- [System Design](tech/system-design.md): In-depth architectural details, database schemas, role-based access control, the fare calculation engine, Stripe integrations, and security models.
- [Mailer Setup](tech/mailer-setup.md): Environment configuration, usage instructions, and templates for the Resend transactional email integration.
- [Integrations & External Accounts](tech/integrations.md): A full list of every external service and account used in the project (Supabase, Stripe, Mapbox, Resend, Google OAuth, Vercel), including what each service does, required environment variables, and links to dashboards.

## 📝 Plans
For project management and product roadmap planning.
- [Toronto City Limo Replication Plan](plans/toronto-city-limo-replication.md): Phased project plan outlining the steps to build feature parity with torontocitylimo.ca, including a mode-aware booking engine, hourly vs one-way trips, and richer fleet/service pages.
