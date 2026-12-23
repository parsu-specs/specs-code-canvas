import { describe, expect, it } from "vitest";
import { SITE_PALETTE_IDS } from "../data/types";
import { contrastRatio, profilePaletteFor, readableForeground } from "./profilePalette";

describe("system palette contrast", () => {
  it.each(["sunset", "rosewater", "orchid", "velvet", "jade", "meadow", "honey"] as const)(
    "light %s keeps its two-tone pair distinct",
    (id) => {
      const colors = profilePaletteFor(id, "light");
      expect(contrastRatio(colors.primary, colors.secondary)).toBeGreaterThanOrEqual(3);
    },
  );

  for (const mode of ["light", "dark"] as const) {
    it.each(SITE_PALETTE_IDS)(`${mode} %s keeps semantic text readable`, (id) => {
      const colors = profilePaletteFor(id, mode);
      expect(contrastRatio(colors.foreground, colors.surface)).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(readableForeground(colors.primary), colors.primary),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(readableForeground(colors.secondary), colors.secondary),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(readableForeground(colors.accent), colors.accent),
      ).toBeGreaterThanOrEqual(4.5);
    });
  }
});
