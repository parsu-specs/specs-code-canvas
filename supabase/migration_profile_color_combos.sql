-- Allow developer profiles to choose a scoped color combo or derive colors from a profile photo.
-- Existing legacy color ids remain valid and are mapped in the client.
alter table profiles alter column color set default 'default';
alter table profiles drop constraint if exists profiles_color_valid;
alter table profiles add constraint profiles_color_valid
  check (color in ('photo', 'default', 'ember', 'lagoon', 'canopy', 'lilac', 'marigold', 'yellow', 'mint', 'pink', 'sky', 'purple', 'paper', 'surface'));
