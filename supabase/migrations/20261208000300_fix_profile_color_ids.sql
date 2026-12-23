-- Align the database allowlist with the final developer color-combo ids.
update profiles
set color = case color
  when 'sunset' then 'ember'
  when 'ocean' then 'lagoon'
  when 'forest' then 'canopy'
  when 'citrus' then 'marigold'
  else color
end
where color in ('sunset', 'ocean', 'forest', 'citrus');

alter table profiles drop constraint if exists profiles_color_valid;
alter table profiles add constraint profiles_color_valid
  check (color in (
    'photo', 'default', 'ember', 'lagoon', 'canopy', 'lilac', 'marigold',
    'yellow', 'mint', 'pink', 'sky', 'lavender', 'purple', 'paper', 'surface'
  ));
