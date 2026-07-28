-- Close the booking-state tampering holes found in the pre-launch audit (29 Jul).
--
-- The audit proved, against the live database with a real non-admin customer's
-- JWT, that `authenticated` could do all of this straight through PostgREST —
-- no app code involved, because the client holds a usable Supabase token:
--
--   UPDATE bookings SET payment_status='paid'   -> free ride (dispatch treats
--                                                  'paid' as secured funds)
--   UPDATE bookings SET status='in_progress'    -> OTP bypass; the assigned
--                                                  driver can then complete the
--                                                  ride and force a card capture
--   UPDATE bookings SET pickup_datetime=...     -> defeats the cancellation
--                                                  penalty ladder entirely
--   INSERT INTO bookings (...)                  -> forged booking: $0.01 fare,
--                                                  payment_status 'paid',
--                                                  attacker-chosen driver_payout
--
-- Two separate gaps produced that: `prevent_booking_payout_tamper` was BEFORE
-- UPDATE only (so INSERT was completely unguarded), and it froze only the MONEY
-- columns — payment state was never in its list.
--
-- The fix is grant-first rather than trigger-first. Every write to bookings
-- already goes through a server action; no client component writes this table.
-- So `authenticated` loses INSERT/UPDATE outright and the server actions move to
-- the service role. The trigger is widened as defence in depth, for the day
-- someone restores a grant in the dashboard.
--
-- Column-level SELECT grants are deliberately untouched: they are what keeps
-- start_otp / otp_attempts / otp_last_attempt_at unreadable by clients, and a
-- blanket `revoke all` followed by `grant select` would silently expose them.

-- ---------------------------------------------------------------------------
-- 1. bookings: writes become server-only.
-- ---------------------------------------------------------------------------
revoke insert, update on table public.bookings from authenticated;
revoke insert, update on table public.bookings from anon;

-- ---------------------------------------------------------------------------
-- 1b. Identify the balance payment exactly, so a duplicate can be told apart
-- from the same payment settling twice.
--
-- reconcileOrphanCharge could compare `stripe_payment_id` for the main payment,
-- but a deposit booking's balance intent was stored nowhere. It fell back to
-- "balance_method is already 'online' => benign twin", which also swallowed a
-- GENUINE second online balance charge: the customer was charged twice, with no
-- refund, no ledger row and no alert. Recording the intent on the claim makes
-- the twin test exact.
-- ---------------------------------------------------------------------------
alter table public.bookings add column if not exists balance_payment_id text;
comment on column public.bookings.balance_payment_id is
  'Stripe PaymentIntent that settled the balance of a deposit booking. Written atomically with balance_paid_at so duplicate charges can be distinguished from the same charge settling twice.';

-- ---------------------------------------------------------------------------
-- 2. The tamper guard: now covers INSERT, and freezes payment/lifecycle state.
--
-- Trust is decided by `current_user`, not by the JWT claims alone. A
-- SECURITY DEFINER RPC (start_ride_with_otp, driver_decline_ride) executes as
-- its owner, so current_user is 'postgres' there and those flows keep working;
-- a direct PostgREST call runs with `set local role authenticated` and is
-- therefore untrusted. The old claims-based checks are kept so a plain psql or
-- service-role connection stays exempt exactly as before.
-- ---------------------------------------------------------------------------
create or replace function public.prevent_booking_payout_tamper()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if current_user in ('postgres', 'service_role', 'supabase_admin')
     or coalesce(current_setting('request.jwt.claims', true), '') = ''
     or coalesce((current_setting('request.jwt.claims', true)::json ->> 'role'), '') = 'service_role'
     or public.has_role(auth.uid(), 'admin') then
    return new;
  end if;

  -- Every legitimate insert now runs as the service role (createBookingAction),
  -- so an untrusted insert is by definition a forgery attempt. Refuse rather
  -- than pin: there is no client-side fare to salvage, since the fare is
  -- recomputed server-side before the row is ever written.
  if TG_OP = 'INSERT' then
    raise exception 'Bookings can only be created by the booking service';
  end if;

  if new.driver_payout is distinct from old.driver_payout
     or new.tip is distinct from old.tip then
    raise exception 'driver_payout and tip can only be set by an administrator';
  end if;

  if new.fare_estimate is distinct from old.fare_estimate
     or new.base_fare is distinct from old.base_fare
     or new.markup_amount is distinct from old.markup_amount
     or new.airport_fee is distinct from old.airport_fee
     or new.tax_amount is distinct from old.tax_amount
     or new.stops is distinct from old.stops then
    raise exception 'Fare amounts and stops can only be set by an administrator';
  end if;

  if new.cancellation_penalty_rate is distinct from old.cancellation_penalty_rate
     or new.cancellation_penalty is distinct from old.cancellation_penalty
     or new.refund_amount is distinct from old.refund_amount
     or new.stripe_refund_id is distinct from old.stripe_refund_id then
    raise exception 'Cancellation amounts can only be set by an administrator';
  end if;

  if new.payment_mode is distinct from old.payment_mode
     or new.deposit_amount is distinct from old.deposit_amount
     or new.balance_due is distinct from old.balance_due
     or new.balance_paid_at is distinct from old.balance_paid_at
     or new.balance_method is distinct from old.balance_method
     or new.balance_payment_id is distinct from old.balance_payment_id then
    raise exception 'Deposit and balance fields can only be set by an administrator';
  end if;

  -- The columns this migration exists for. `payment_status` is what dispatch
  -- reads as proof of funds; `status` is what the OTP gate defends; the rest
  -- re-point the booking at a different person, ride or price tier.
  if new.payment_status is distinct from old.payment_status
     or new.status is distinct from old.status
     or new.driver_id is distinct from old.driver_id
     or new.customer_id is distinct from old.customer_id
     or new.pickup_datetime is distinct from old.pickup_datetime
     or new.start_otp is distinct from old.start_otp
     or new.reference is distinct from old.reference
     or new.vehicle_id is distinct from old.vehicle_id
     or new.stripe_payment_id is distinct from old.stripe_payment_id
     or new.authorized_at is distinct from old.authorized_at
     or new.captured_at is distinct from old.captured_at then
    raise exception 'Booking state can only be changed by the booking service';
  end if;

  return new;
end;
$$;

drop trigger if exists booking_payout_tamper on public.bookings;
create trigger booking_payout_tamper
  before insert or update on public.bookings
  for each row execute function public.prevent_booking_payout_tamper();

-- ---------------------------------------------------------------------------
-- 3. driver_documents: stop clients writing the storage path.
--
-- `file_url` was free text and client-writable, so an applicant could point a
-- row at ANOTHER user's uploaded licence. The admin review dialog signs
-- whatever path it finds using bucket-wide admin credentials, so the reviewer
-- would be shown the victim's genuine document under the attacker's name.
-- submitDriverApplicationAction already pins paths to `${uid}/`; that check was
-- simply bypassable by calling PostgREST directly. Nothing client-side inserts
-- here — the server action writes via the service role.
-- ---------------------------------------------------------------------------
revoke insert, update on table public.driver_documents from authenticated;
revoke select on table public.driver_documents from anon;

-- ---------------------------------------------------------------------------
-- 4. profiles: email is an auth identity key, so clients must not write it.
--
-- Google sign-in resolves an existing Supabase user by looking up
-- profiles.email. A user who could rewrite their own email to a colleague's
-- address could therefore capture that person's first Google sign-in. No client
-- component writes profiles at all; the only writer is the service role.
-- The unique index makes the collision impossible to create even by mistake.
-- ---------------------------------------------------------------------------
revoke insert, update on table public.profiles from authenticated;
revoke select on table public.profiles from anon;

create unique index if not exists profiles_email_lower_key
  on public.profiles (lower(email))
  where email is not null;

-- ---------------------------------------------------------------------------
-- 5. anon holds SELECT on tables whose policies are all `to authenticated`.
--
-- Nothing leaks today — an anonymous caller matches no policy — but a policy
-- added later in the dashboard defaults to role `public`, which includes anon,
-- and that single click would turn into an unauthenticated dump of every
-- passenger's name and phone or every chauffeur's licence and earnings.
-- vehicles / pricing_config / tariff_destinations keep anon SELECT: the public
-- site reads the rate card and fleet before sign-in.
-- ---------------------------------------------------------------------------
revoke select on table public.drivers from anon;
revoke select on table public.payments from anon;
revoke select on table public.user_roles from anon;

-- ---------------------------------------------------------------------------
-- 6. The pricing capability was code-only.
--
-- 20260717200000 introduced the `pricing` role so dispatch admins could not
-- change the rate card, and the server action enforces it — but the table
-- policies still said `admin` and `authenticated` held arwd, so any admin could
-- reprice every quote (or strand the table at zero active rows) straight
-- through PostgREST. All writes go through the service role in code.
-- ---------------------------------------------------------------------------
revoke insert, update, delete on table public.pricing_config from authenticated;
revoke insert, update, delete on table public.tariff_destinations from authenticated;

drop policy if exists "Admins manage pricing config" on public.pricing_config;
create policy "Pricing role manages pricing config"
  on public.pricing_config for all
  using (public.has_role(auth.uid(), 'pricing'))
  with check (public.has_role(auth.uid(), 'pricing'));

drop policy if exists "Admins manage tariff destinations" on public.tariff_destinations;
create policy "Pricing role manages tariff destinations"
  on public.tariff_destinations for all
  using (public.has_role(auth.uid(), 'pricing'))
  with check (public.has_role(auth.uid(), 'pricing'));

-- ---------------------------------------------------------------------------
-- 7. Reconciliation identifiers are not the booking parties' business.
--    20260716140000 deliberately withheld stripe_refund_id; the column-grant
--    restore in 20260717120000 handed it back by accident.
-- ---------------------------------------------------------------------------
revoke select (stripe_refund_id, stripe_payment_id) on public.bookings from authenticated;
