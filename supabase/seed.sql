-- ============================================================================
--  SophRia — Fleet & Initial Seed Data (supabase/seed.sql)
-- ============================================================================
--  Load into a fresh Supabase database via `supabase db reset` or the SQL editor.
-- ============================================================================

------------------------------------------------------------------ vehicles (Initial Fleet Catalog)
insert into public.vehicles (id, name, type, capacity, luggage, base_rate, hourly_rate, features, description, image_url, is_active) values
  ('00000000-0000-4000-c000-000000000001', 'Executive Sedan',    'sedan',     3,  2,  95, 85, array['Mercedes E-Class / Cadillac CT6','Leather interior','Bottled water','Phone chargers'], 'Refined executive sedan for airport transfers, corporate travel, and private city rides.', '/vehicles/sedan.jpg',    true),
  ('00000000-0000-4000-c000-000000000002', 'Business Class',     'business',  3,  3, 130, 95, array['Mercedes S-Class','Extra legroom','Privacy partition','Onboard Wi-Fi'],                  'First-class comfort for executives and VIP airport coordination.',                         '/vehicles/business.jpg', true),
  ('00000000-0000-4000-c000-000000000003', 'Luxury SUV',         'suv',       6,  5, 130,120, array['Cadillac Escalade / GMC Yukon','Seats up to 6','Ample luggage','Winter-ready'],        'Spacious luxury SUV for family transfers, group travel, and extra luggage capacity.',       '/vehicles/suv.jpg',      true),
  ('00000000-0000-4000-c000-000000000004', 'Stretch Limousine',  'limousine', 8,  4, 260,180, array['Lincoln Stretch','Mood lighting','Premium sound','Champagne service'],                  'Elegant stretch limousine — the ultimate statement for weddings and special events.',       '/vehicles/limo.jpg',     true),
  ('00000000-0000-4000-c000-000000000005', 'Executive Sprinter', 'party_bus',14, 10, 320,220, array['Mercedes-Benz Sprinter','Standing room','Group transport','Event-ready'],               'Corporate shuttle and group transport for airport groups and private event transfers.',     '/vehicles/sprinter.jpg', true)
on conflict (id) do nothing;
