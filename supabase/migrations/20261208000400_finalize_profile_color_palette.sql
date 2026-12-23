-- Finalize developer color combos and cached profile-image palettes.
-- Safe to run after any earlier profile color/image palette migrations.
begin;

-- Keep rows created with the earlier temporary combo names usable.
update public.profiles
set color = case color
  when 'sunset' then 'ember'
  when 'ocean' then 'lagoon'
  when 'forest' then 'canopy'
  when 'citrus' then 'marigold'
  else color
end
where color in ('sunset', 'ocean', 'forest', 'citrus');

alter table public.profiles alter column color set default 'default';
alter table public.profiles drop constraint if exists profiles_color_valid;
alter table public.profiles add constraint profiles_color_valid
  check (color in (
    'photo', 'default', 'ember', 'lagoon', 'canopy', 'lilac', 'marigold',
    'yellow', 'mint', 'pink', 'sky', 'lavender', 'purple', 'paper', 'surface'
  ));

alter table public.profiles add column if not exists image_palette jsonb;

-- Convert the first cached-palette shape to the semantic shape used now.
update public.profiles
set image_palette = jsonb_build_object(
  'primary', image_palette->>'primary',
  'secondary', image_palette->>'onPrimary',
  'surface', image_palette->>'accent',
  'foreground', image_palette->>'ink'
)
where image_palette is not null
  and image_palette ? 'onPrimary'
  and not image_palette ? 'secondary';

alter table public.profiles drop constraint if exists profiles_image_palette_valid;
alter table public.profiles add constraint profiles_image_palette_valid
  check (
    image_palette is null
    or (
      jsonb_typeof(image_palette) = 'object'
      and image_palette ? 'primary'
      and image_palette ? 'secondary'
      and image_palette ? 'surface'
      and image_palette ? 'foreground'
    )
  );

commit;
