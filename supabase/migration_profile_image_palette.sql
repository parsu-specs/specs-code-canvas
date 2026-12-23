-- Store the pre-computed palette extracted from a developer profile image.
alter table profiles add column if not exists image_palette jsonb;

-- Convert palettes created by the previous field assignment.
update profiles
set image_palette = jsonb_build_object(
  'primary', image_palette->>'primary',
  'secondary', image_palette->>'onPrimary',
  'surface', image_palette->>'accent',
  'foreground', image_palette->>'ink'
)
where image_palette is not null
  and image_palette ? 'onPrimary'
  and not image_palette ? 'secondary';

alter table profiles drop constraint if exists profiles_image_palette_valid;
alter table profiles add constraint profiles_image_palette_valid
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
