import type { ProfileImagePalette } from "../data/types";
import type { SharePalette } from "./shareImage";

export type ProfileColorId =
  "default" | "ember" | "lagoon" | "canopy" | "lilac" | "marigold" | "photo";

export type ProfileColorCombo = {
  id: ProfileColorId;
  label: string;
  primary: string;
  secondary: string;
  accent: string;
  foreground: string;
};

export const PROFILE_COLOR_COMBOS: readonly ProfileColorCombo[] = [
  {
    id: "photo",
    label: "Profile",
    primary: "#6558bd",
    secondary: "#ede9ff",
    accent: "#e8c451",
    foreground: "#21143d",
  },
  {
    id: "default",
    label: "Default",
    primary: "#6558bd",
    secondary: "#ede9ff",
    accent: "#e8c451",
    foreground: "#21143d",
  },
  {
    id: "ember",
    label: "Ember",
    primary: "#e85d3f",
    secondary: "#fff0e7",
    accent: "#f3b63f",
    foreground: "#3d1b18",
  },
  {
    id: "lagoon",
    label: "Lagoon",
    primary: "#247f9e",
    secondary: "#e4f5f7",
    accent: "#f2c14e",
    foreground: "#12313d",
  },
  {
    id: "canopy",
    label: "Canopy",
    primary: "#39785c",
    secondary: "#e8f4e9",
    accent: "#e9bd55",
    foreground: "#18372a",
  },
  {
    id: "lilac",
    label: "Lilac",
    primary: "#8c68bd",
    secondary: "#f3ecff",
    accent: "#ed9fca",
    foreground: "#302044",
  },
  {
    id: "marigold",
    label: "Marigold",
    primary: "#d28b22",
    secondary: "#fff6d8",
    accent: "#73a95b",
    foreground: "#38250c",
  },
];

const LEGACY_COLOR_MAP: Record<string, ProfileColorId> = {
  sunset: "ember",
  ocean: "lagoon",
  forest: "canopy",
  citrus: "marigold",
  yellow: "marigold",
  mint: "canopy",
  pink: "ember",
  sky: "lagoon",
  lavender: "lilac",
  purple: "lilac",
  paper: "default",
  surface: "default",
};

export function profileColorId(value: string | undefined): ProfileColorId {
  if (PROFILE_COLOR_COMBOS.some((combo) => combo.id === value)) return value as ProfileColorId;
  return LEGACY_COLOR_MAP[value ?? ""] ?? "default";
}

export function effectiveProfileColor(
  value: string | undefined,
  imageUrl?: string,
): ProfileColorId {
  const id = profileColorId(value);
  return !imageUrl && id === "photo" ? "default" : id;
}

export function normalizeProfileImagePalette(
  imagePalette: ProfileImagePalette | undefined,
): ProfileImagePalette | undefined {
  if (!imagePalette) return undefined;
  const raw = imagePalette as ProfileImagePalette & {
    accent?: string;
    ink?: string;
    onPrimary?: string;
  };
  const secondary = raw.secondary ?? raw.onPrimary;
  const surface = raw.surface ?? raw.accent;
  const foreground = raw.foreground ?? raw.ink;
  if (!raw.primary || !secondary || !surface || !foreground) return undefined;
  return { primary: raw.primary, secondary, surface, foreground };
}

export function profileColorCombo(
  value: string | undefined,
  imagePalette?: ProfileImagePalette,
): ProfileColorCombo {
  const id = profileColorId(value);
  const normalizedPalette = normalizeProfileImagePalette(imagePalette);
  if (id === "photo" && normalizedPalette) {
    return {
      id,
      label: "Profile",
      primary: normalizedPalette.primary,
      secondary: normalizedPalette.surface,
      accent: normalizedPalette.secondary,
      foreground: normalizedPalette.foreground,
    };
  }
  return PROFILE_COLOR_COMBOS.find((combo) => combo.id === id) ?? PROFILE_COLOR_COMBOS[0];
}

export function profileImagePaletteFromSharePalette(palette: SharePalette): ProfileImagePalette {
  return {
    primary: palette.primary,
    secondary: palette.accent,
    surface: `color-mix(in srgb, ${palette.primary} 18%, white)`,
    foreground: palette.onPrimary === "#ffffff" ? palette.ink : palette.onPrimary,
  };
}

export function profileImagePaletteToSharePalette(palette: ProfileImagePalette): SharePalette {
  const normalized = normalizeProfileImagePalette(palette);
  if (!normalized) return profileColorSharePalette("default");
  return {
    primary: normalized.primary,
    accent: normalized.secondary,
    ink: normalized.foreground,
    onPrimary: normalized.surface,
  };
}

export function profileColorSharePalette(
  value: string | undefined,
  imagePalette?: ProfileImagePalette,
): SharePalette {
  const combo = profileColorCombo(value, imagePalette);
  return {
    primary: combo.primary,
    accent: combo.accent,
    ink: combo.foreground,
    onPrimary: combo.secondary,
  };
}
