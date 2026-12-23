-- Remove the profile-specific color systems. Account-wide palette is now the
-- only source of profile accents and is resolved for the viewer's mode.
begin;

alter table public.profiles drop constraint if exists profiles_color_valid;
alter table public.profiles drop constraint if exists profiles_theme_valid;
alter table public.profiles drop constraint if exists profiles_image_palette_valid;
alter table public.profiles drop constraint if exists profiles_palette_valid;
alter table public.profiles add constraint profiles_palette_valid
  check (palette is null or palette in ('candy', 'ocean', 'sunset', 'forest', 'mono', 'bubblegum', 'citrus', 'grape', 'midnight', 'ember', 'rosewater', 'orchid', 'velvet', 'storm', 'lagoon', 'jade', 'meadow', 'honey'));
alter table public.profiles drop column if exists color;
alter table public.profiles drop column if exists image_palette;
alter table public.profiles drop column if exists theme;

commit;
