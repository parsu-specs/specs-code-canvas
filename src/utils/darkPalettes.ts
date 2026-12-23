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
  body = "#c4ccdb",
  muted = "#a6b1c5",
): { label: string; colors: DarkColors } => ({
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
    body,
    muted,
    outline: "#4a5364",
    divider: "#394556",
  },
});

export const DARK_PALETTES = {
  candy: dark("Twilight", "#121018", "#1b1724", "#241f30", "#c2a5f5", "#3d304f", "#492d40"),
  ocean: dark("Abyss", "#0c151c", "#121f29", "#1b2c38", "#7bc9e8", "#244355", "#3d334b"),
  sunset: dark("Ember", "#19120f", "#241b17", "#30251f", "#f2ad7e", "#51382a", "#4e2c31"),
  forest: dark("Moss", "#101711", "#19221a", "#232f24", "#a1c992", "#3a462c", "#493336"),
  mono: dark("Graphite", "#141414", "#1e1e1e", "#2a2a2a", "#d0d0d0", "#3b3b3b", "#403436"),
  bubblegum: dark("Rosewood", "#1a1115", "#25191f", "#33232b", "#e6a0b3", "#4b2d3b", "#542d3b"),
  citrus: dark("Firefly", "#15170e", "#1f2317", "#2c3021", "#c5d487", "#454829", "#49342e"),
  grape: dark("Amethyst", "#16111d", "#211a2b", "#2d243b", "#bca4ed", "#423156", "#4c2e4e"),
  midnight: dark("Midnight", "#10131c", "#191e2c", "#242b3d", "#a5b6ee", "#323f60", "#42314a"),
  red: dark("Cinder", "#1d1010", "#291617", "#38201f", "#ff8b78", "#5a3028", "#61313b"),
  rose: dark("Ruby", "#1d1017", "#291820", "#38232c", "#f18aaa", "#613244", "#63343d"),
  pink: dark("Neon", "#1e0e1b", "#2d1427", "#3c1c35", "#f58ac2", "#632d50", "#6b3051"),
  fuchsia: dark("Ultraviolet", "#1d0b20", "#2d1230", "#3c1a40", "#ee8fff", "#683275", "#702e61"),
  purple: dark("Amethyst", "#180d25", "#26143a", "#352052", "#d0a7ff", "#5a3680", "#663b6f"),
  violet: dark("Blacklight", "#160d25", "#24143b", "#332052", "#c2a5ff", "#53367f", "#63386c"),
  indigo: dark("Cosmos", "#0f1126", "#171a38", "#242751", "#aeb9ff", "#35417a", "#493d72"),
  blue: dark("Midnight", "#0b1426", "#12203a", "#1d2d4b", "#8ebdff", "#2b4f82", "#3b4775"),
  sky: dark("Stormglass", "#0b1822", "#102638", "#1a354b", "#7dd8ff", "#285674", "#315879"),
  cyan: dark("Subzero", "#081a20", "#0e2a33", "#173d47", "#79edff", "#21606b", "#276674"),
  teal: dark("Undertow", "#081c1c", "#0e2d2c", "#17413f", "#73e7d1", "#24675e", "#2d6b69"),
  emerald: dark("Jade", "#071d17", "#0d3026", "#164538", "#79e5b1", "#26715a", "#2d7160"),
  green: dark("Forest", "#0c1d12", "#132f1c", "#1d4428", "#8bdf9c", "#2c7040", "#39734a"),
  lime: dark("Toxic", "#17200a", "#253414", "#35491d", "#c5f56e", "#587b23", "#657932"),
  yellow: dark("Solar", "#211b08", "#342b0d", "#493b12", "#ffe27a", "#80651c", "#775a25"),
  amber: dark("Molten", "#211509", "#35220d", "#4a3013", "#ffd37a", "#80501a", "#78432a"),
  orange: dark("Furnace", "#211109", "#351a0d", "#4a2613", "#ffae78", "#80401e", "#793238"),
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
