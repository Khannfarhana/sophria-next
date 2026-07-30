-- Add is_featured flag to vehicles.
-- Featured vehicles (up to 3) are shown on the homepage fleet preview section.
-- Defaults to false so existing vehicles are unaffected.

alter table public.vehicles
  add column if not exists is_featured boolean not null default false;

comment on column public.vehicles.is_featured is
  'When true, this vehicle class appears in the homepage "The Fleet" preview section (max 3 shown, ordered by sort_order).';
