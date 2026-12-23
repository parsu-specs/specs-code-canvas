import { darkPaletteFor } from "./darkPalettes";
import { SITE_PALETTE_IDS } from "../data/types";

export type ProfilePalette = {
  primary: string;
  secondary: string;
  surface: string;
  foreground: string;
  accent: string;
};

const LIGHT: Record<string, ProfilePalette> = {
  candy: { primary: "#6558bd", secondary: "#e8c451", surface: "#fff8fb", foreground: "#21143d", accent: "#dfa0a4" },
  ocean: { primary: "#2f6df6", secondary: "#ffcf5c", surface: "#eff8ff", foreground: "#10264a", accent: "#4fd1b5" },
  sunset: { primary: "#9d4edd", secondary: "#ff9e00", surface: "#fff3e8", foreground: "#3d1b18", accent: "#ff5d8f" },
  forest: { primary: "#2d6a4f", secondary: "#e9c46a", surface: "#eef7ed", foreground: "#18372a", accent: "#74c69d" },
  mono: { primary: "#3f3f3f", secondary: "#8a8a8a", surface: "#f4f4f4", foreground: "#202020", accent: "#b0b0b0" },
  bubblegum: { primary: "#d6336c", secondary: "#ffd166", surface: "#fff0f5", foreground: "#48132a", accent: "#8ce8d2" },
  citrus: { primary: "#65a30d", secondary: "#facc15", surface: "#f5fbe8", foreground: "#26340d", accent: "#fb7185" },
  grape: { primary: "#6d28d9", secondary: "#e9d5ff", surface: "#f7f1ff", foreground: "#2d155f", accent: "#f0abfc" },
  midnight: { primary: "#4f46a5", secondary: "#e8c451", surface: "#eef0ff", foreground: "#1c2145", accent: "#7dd3b8" },
  red: { primary: "#c62828", secondary: "#f6bd60", surface: "#fff2ef", foreground: "#421313", accent: "#ef8354" },
  rose: { primary: "#be4168", secondary: "#f7cad0", surface: "#fff1f4", foreground: "#431827", accent: "#e5989b" },
  pink: { primary: "#c0267a", secondary: "#f9a8d4", surface: "#fff0f8", foreground: "#451333", accent: "#f472b6" },
  fuchsia: { primary: "#a21caf", secondary: "#f0abfc", surface: "#fff0ff", foreground: "#3d1245", accent: "#e879f9" },
  purple: { primary: "#7e22ce", secondary: "#d8b4fe", surface: "#f8f0ff", foreground: "#321050", accent: "#c084fc" },
  violet: { primary: "#6d28d9", secondary: "#c4b5fd", surface: "#f4f0ff", foreground: "#28134d", accent: "#a78bfa" },
  indigo: { primary: "#4338ca", secondary: "#a5b4fc", surface: "#eef1ff", foreground: "#1e2353", accent: "#818cf8" },
  blue: { primary: "#1d4ed8", secondary: "#93c5fd", surface: "#edf6ff", foreground: "#102a52", accent: "#60a5fa" },
  sky: { primary: "#0284c7", secondary: "#bae6fd", surface: "#edfbff", foreground: "#12344a", accent: "#38bdf8" },
  cyan: { primary: "#0e7490", secondary: "#a5f3fc", surface: "#ecfeff", foreground: "#12383d", accent: "#22d3ee" },
  teal: { primary: "#0f766e", secondary: "#99f6e4", surface: "#edfffc", foreground: "#123b39", accent: "#2dd4bf" },
  emerald: { primary: "#047857", secondary: "#a7f3d0", surface: "#edfff7", foreground: "#123b2d", accent: "#34d399" },
  green: { primary: "#15803d", secondary: "#bbf7d0", surface: "#effff2", foreground: "#153b21", accent: "#4ade80" },
  lime: { primary: "#4d7c0f", secondary: "#d9f99d", surface: "#f7ffe8", foreground: "#293b12", accent: "#a3e635" },
  yellow: { primary: "#a16207", secondary: "#fef08a", surface: "#fffde8", foreground: "#47320b", accent: "#facc15" },
  amber: { primary: "#b45309", secondary: "#fde68a", surface: "#fff8e8", foreground: "#4a260c", accent: "#fbbf24" },
  orange: { primary: "#c2410c", secondary: "#fed7aa", surface: "#fff4eb", foreground: "#4a1d0c", accent: "#fb923c" },
};

export function profilePaletteFor(id: string | undefined, mode?: "light" | "dark"): ProfilePalette {
  const key = SITE_PALETTE_IDS.includes(id as (typeof SITE_PALETTE_IDS)[number]) ? id! : "candy";
  const resolvedMode = mode ?? (typeof document !== "undefined" && document.documentElement.dataset.mode === "dark" ? "dark" : "light");
  if (resolvedMode === "dark") {
    const colors = darkPaletteFor(key).colors;
    return {
      primary: colors.primary,
      secondary: colors.secondary,
      surface: colors.surface,
      foreground: colors.foreground,
      accent: colors.accent,
    };
  }
  return LIGHT[key] ?? LIGHT.candy;
}

export function profileSharePalette(id: string | undefined, mode?: "light" | "dark") {
  const colors = profilePaletteFor(id, mode);
  return {
    primary: colors.primary,
    accent: colors.accent,
    ink: colors.foreground,
    onPrimary: colors.secondary,
  };
}
