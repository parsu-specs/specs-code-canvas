import { SITE_PALETTE_IDS } from "../data/types.ts";

type SitePaletteId = (typeof SITE_PALETTE_IDS)[number];
type DarkColors = Record<string, string>;
const dark = (
  label: string,
  background: string,
  panel: string,
  surface: string,
  primary: string,
  secondary: string,
  accent: string,
  foreground = "#f0f2f8",
) => ({
  label,
  colors: {
    background,
    panel,
    surface,
    primary,
    secondary,
    success: "#284334",
    accent,
    info: "#293e4c",
    tertiary: "#343a4d",
    "brand-surface": panel,
    foreground,
    body: "#c4ccdb",
    muted: "#a6b1c5",
    outline: "#4a5364",
    divider: "#394556",
  },
});

export const DARK_PALETTES = {
  candy: dark("Twilight", "#121018", "#1b1724", "#241f30", "#c2a5f5", "#5a4310", "#6b3d4f"),
  ocean: dark("Abyss", "#0c151c", "#121f29", "#1b2c38", "#7bc9e8", "#5a4310", "#1d6356"),
  sunset: dark("Ember", "#19120f", "#241b17", "#30251f", "#f2ad7e", "#6b304c", "#8a4d16"),
  forest: dark("Moss", "#101711", "#19221a", "#232f24", "#a1c992", "#55451d", "#476b58"),
  mono: dark("Graphite", "#141414", "#1e1e1e", "#2a2a2a", "#d0d0d0", "#666666", "#a0a0a0"),
  bubblegum: dark("Rosewood", "#1a1115", "#25191f", "#33232b", "#e6a0b3", "#5c2d4d", "#6e304c"),
  citrus: dark("Firefly", "#15170e", "#1f2317", "#2c3021", "#c5d487", "#4f5418", "#8c3348"),
  grape: dark("Amethyst", "#16111d", "#211a2b", "#2d243b", "#bca4ed", "#4a315f", "#6e2b74"),
  midnight: dark("Midnight", "#10131c", "#191e2c", "#242b3d", "#a5b6ee", "#4a4316", "#315f54"),
  ember: dark("Cinder", "#1d1010", "#291617", "#38201f", "#ff8b78", "#285e55", "#8a5420"),
  rosewater: dark("Ruby", "#1d1017", "#291820", "#38232c", "#f18aaa", "#245c69", "#713d4b"),
  orchid: dark("Ultraviolet", "#1d0b20", "#2d1230", "#3c1a40", "#ee8fff", "#46631d", "#74306e"),
  velvet: dark("Nightshade", "#180d25", "#26143a", "#352052", "#d0a7ff", "#633d16", "#5b3b82"),
  storm: dark("Stormglass", "#0b1822", "#102638", "#1a354b", "#7dd8ff", "#703b2a", "#2f6b85"),
  lagoon: dark("Undertow", "#081c1c", "#0e2d2c", "#17413f", "#73e7d1", "#6b3c32", "#2c7065"),
  jade: dark("Verdant", "#071d17", "#0d3026", "#164538", "#79e5b1", "#654514", "#306a54"),
  meadow: dark("Canopy", "#0c1d12", "#132f1c", "#1d4428", "#8bdf9c", "#4a356e", "#397047"),
  honey: dark("Molten", "#211509", "#35220d", "#4a3013", "#ffd37a", "#224775", "#6a5316"),
} satisfies Record<SitePaletteId, { label: string; colors: DarkColors }>;

export function darkPaletteFor(id: string) {
  return DARK_PALETTES[id as SitePaletteId] ?? DARK_PALETTES.candy;
}
export function palettesForMode(
  mode: "light" | "dark",
  lightPalettes: { id: string; label: string; swatches: string[] }[],
) {
  if (mode === "light") return lightPalettes;
  return SITE_PALETTE_IDS.map((id) => {
    const { label, colors } = DARK_PALETTES[id];
    return {
      id,
      label,
      swatches: [
        colors.background,
        colors.surface,
        colors.primary,
        colors.secondary,
        colors.accent,
      ],
    };
  });
}
