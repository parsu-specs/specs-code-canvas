import { SITE_PALETTE_IDS } from "../data/types";
import { darkPaletteFor } from "./darkPalettes";

export type ProfilePalette = {
  primary: string;
  secondary: string;
  surface: string;
  foreground: string;
  accent: string;
};

function luminance(hex: string): number {
  const value = hex.replace("#", "");
  const rgb = [0, 2, 4].map((offset) => Number.parseInt(value.slice(offset, offset + 2), 16) / 255);
  const linear = rgb.map((channel) =>
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
}

export function contrastRatio(first: string, second: string): number {
  const lighter = Math.max(luminance(first), luminance(second));
  const darker = Math.min(luminance(first), luminance(second));
  return (lighter + 0.05) / (darker + 0.05);
}

export function readableForeground(background: string): "#161b29" | "#ffffff" {
  return contrastRatio(background, "#161b29") >= contrastRatio(background, "#ffffff")
    ? "#161b29"
    : "#ffffff";
}

export const LIGHT_PALETTES: Record<string, ProfilePalette> = {
  candy: {
    primary: "#6558bd",
    secondary: "#e8c451",
    surface: "#fff8fb",
    foreground: "#21143d",
    accent: "#dfa0a4",
  },
  ocean: {
    primary: "#2f6df6",
    secondary: "#e8c451",
    surface: "#eff8ff",
    foreground: "#10264a",
    accent: "#4fd1b5",
  },
  sunset: {
    primary: "#c44b30",
    secondary: "#e5d5f4",
    surface: "#fff6ee",
    foreground: "#3e1a14",
    accent: "#d28a36",
  },
  forest: {
    primary: "#2d6a4f",
    secondary: "#e9c46a",
    surface: "#eef7ed",
    foreground: "#18372a",
    accent: "#74c69d",
  },
  mono: {
    primary: "#3f3f3f",
    secondary: "#8a8a8a",
    surface: "#f4f4f4",
    foreground: "#202020",
    accent: "#b0b0b0",
  },
  bubblegum: {
    primary: "#d6336c",
    secondary: "#8ce8d2",
    surface: "#fff0f5",
    foreground: "#48132a",
    accent: "#ff5d8f",
  },
  citrus: {
    primary: "#65a30d",
    secondary: "#facc15",
    surface: "#f5fbe8",
    foreground: "#26340d",
    accent: "#fb7185",
  },
  grape: {
    primary: "#6d28d9",
    secondary: "#e9d5ff",
    surface: "#f7f1ff",
    foreground: "#2d155f",
    accent: "#f0abfc",
  },
  midnight: {
    primary: "#4f46a5",
    secondary: "#e8c451",
    surface: "#eef0ff",
    foreground: "#1c2145",
    accent: "#7dd3b8",
  },
  ember: {
    primary: "#c62828",
    secondary: "#4fd1b5",
    surface: "#fff2ef",
    foreground: "#421313",
    accent: "#f6bd60",
  },
  rosewater: {
    primary: "#b23a63",
    secondary: "#d9e8f2",
    surface: "#fff7f8",
    foreground: "#3b1a27",
    accent: "#e8a9b8",
  },
  orchid: {
    primary: "#9b2c9f",
    secondary: "#e5f0c5",
    surface: "#fff7ff",
    foreground: "#351338",
    accent: "#d59ad8",
  },
  velvet: {
    primary: "#7135a6",
    secondary: "#f2d9b0",
    surface: "#fbf7ff",
    foreground: "#2d164b",
    accent: "#c4a5df",
  },
  storm: {
    primary: "#036b99",
    secondary: "#ef8354",
    surface: "#edfbff",
    foreground: "#12344a",
    accent: "#bae6fd",
  },
  lagoon: {
    primary: "#0f766e",
    secondary: "#ef8354",
    surface: "#edfffc",
    foreground: "#123b39",
    accent: "#99f6e4",
  },
  jade: {
    primary: "#087f5b",
    secondary: "#f4ddb0",
    surface: "#f2fcf7",
    foreground: "#123b2e",
    accent: "#8ed2b5",
  },
  meadow: {
    primary: "#287a4b",
    secondary: "#e5daf5",
    surface: "#f3fbf4",
    foreground: "#173b24",
    accent: "#9dcea9",
  },
  honey: {
    primary: "#a85d0a",
    secondary: "#dbe9f8",
    surface: "#fffaf0",
    foreground: "#48270c",
    accent: "#f1c66a",
  },
};

export function profilePaletteFor(id: string | undefined, mode?: "light" | "dark"): ProfilePalette {
  const key = SITE_PALETTE_IDS.includes(id as (typeof SITE_PALETTE_IDS)[number]) ? id! : "candy";
  const resolved =
    mode ??
    (typeof document !== "undefined" && document.documentElement.dataset.mode === "dark"
      ? "dark"
      : "light");
  if (resolved === "dark") {
    const colors = darkPaletteFor(key).colors;
    return {
      primary: colors.primary,
      secondary: colors.secondary,
      surface: colors.surface,
      foreground: colors.foreground,
      accent: colors.accent,
    };
  }
  return LIGHT_PALETTES[key] ?? LIGHT_PALETTES.candy;
}

export function profileSharePalette(id: string | undefined, mode?: "light" | "dark") {
  const colors = profilePaletteFor(id, mode);
  return {
    primary: colors.primary,
    accent: colors.accent,
    ink: colors.foreground,
    onPrimary: readableForeground(colors.primary),
  };
}
