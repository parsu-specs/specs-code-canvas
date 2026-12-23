import { SITE_PALETTE_IDS } from "../data/types";
import { applyAppearance } from "./appearance";
import { profilePaletteFor } from "./profilePalette";
import { activeViewerId, viewerSettingKey } from "./viewerCache";

export type Palette = { id: string; label: string; swatches: string[] };
type SitePaletteId = (typeof SITE_PALETTE_IDS)[number];

const META: Record<SitePaletteId, { label: string; swatches: string[] }> = {
  candy: { label: "Candy", swatches: ["#6558bd", "#e8c451", "#9bcab5", "#dfa0a4", "#91b8c8"] },
  ocean: { label: "Ocean", swatches: ["#2f6df6", "#ffcf5c", "#4fd1b5", "#ff9ec6", "#6fc3e8"] },
  sunset: { label: "Sunset", swatches: ["#9d4edd", "#ff9e00", "#8ac926", "#ff5d8f", "#4cc9f0"] },
  forest: { label: "Forest", swatches: ["#2d6a4f", "#e9c46a", "#74c69d", "#e5989b", "#6aaed6"] },
  mono: { label: "Mono", swatches: ["#3f3f3f", "#8a8a8a", "#b0b0b0", "#c9c9c9", "#dcdcdc"] },
  bubblegum: {
    label: "Bubblegum",
    swatches: ["#d6336c", "#ffd166", "#8ce8d2", "#ff5d8f", "#a9def9"],
  },
  citrus: { label: "Citrus", swatches: ["#65a30d", "#facc15", "#4ade80", "#fb7185", "#22d3ee"] },
  grape: { label: "Grape", swatches: ["#6d28d9", "#e9d5ff", "#c4b5fd", "#f0abfc", "#a5b4fc"] },
  midnight: {
    label: "Moonstone",
    swatches: ["#8b7cf6", "#e8c451", "#7dd3b8", "#f2a3b3", "#7cc7e8"],
  },
  ember: { label: "Ember", swatches: ["#c62828", "#f6bd60", "#ef8354", "#d1495b", "#f7ede2"] },
  rosewater: {
    label: "Rosewater",
    swatches: ["#be4168", "#f7cad0", "#e5989b", "#f1a7b8", "#fff1f4"],
  },
  orchid: { label: "Orchid", swatches: ["#a21caf", "#f0abfc", "#e879f9", "#f5d0fe", "#fff0ff"] },
  velvet: { label: "Velvet", swatches: ["#7e22ce", "#d8b4fe", "#c084fc", "#eadcff", "#f8f0ff"] },
  storm: { label: "Storm", swatches: ["#0284c7", "#bae6fd", "#38bdf8", "#7dd3fc", "#edfbff"] },
  lagoon: { label: "Lagoon", swatches: ["#0f766e", "#99f6e4", "#2dd4bf", "#5eead4", "#edfffc"] },
  jade: { label: "Jade", swatches: ["#047857", "#a7f3d0", "#34d399", "#6ee7b7", "#edfff7"] },
  meadow: { label: "Meadow", swatches: ["#15803d", "#bbf7d0", "#4ade80", "#86efac", "#effff2"] },
  honey: { label: "Honey", swatches: ["#b45309", "#fde68a", "#fbbf24", "#fcd34d", "#fff8e8"] },
};

export const PALETTES: Palette[] = SITE_PALETTE_IDS.map((id) => {
  const colors = profilePaletteFor(id, "light");
  return {
    id,
    label: META[id].label,
    // These are the exact semantic colors used by the light runtime theme.
    swatches: [colors.surface, colors.primary, colors.secondary, colors.accent, colors.foreground],
  };
});
const DEFAULT_ID = "candy";
const STORAGE_KEY = "cc.palette.v1";
const isKnown = (id: string): id is SitePaletteId =>
  (SITE_PALETTE_IDS as readonly string[]).includes(id);

function readStored(): string | null {
  try {
    return activeViewerId() ? localStorage.getItem(viewerSettingKey(STORAGE_KEY)) : null;
  } catch {
    return null;
  }
}
export function loadPalette(): string {
  const stored = readStored();
  return stored !== null && isKnown(stored) ? stored : DEFAULT_ID;
}
export function resolvePalette(accountPalette?: string | null): string {
  const clean = accountPalette?.trim();
  return clean && isKnown(clean) ? clean : loadPalette();
}
function applyAttribute(id: string): void {
  if (typeof document === "undefined") return;
  if (id === DEFAULT_ID) document.documentElement.removeAttribute("data-palette");
  else document.documentElement.setAttribute("data-palette", id);
  applyAppearance();
}
export function setPalette(id: string): void {
  const next = isKnown(id) ? id : DEFAULT_ID;
  try {
    if (activeViewerId()) localStorage.setItem(viewerSettingKey(STORAGE_KEY), next);
  } catch {
    /* non-fatal */
  }
  applyAttribute(next);
}
export function initializePalette(): void {
  applyAttribute(loadPalette());
}
