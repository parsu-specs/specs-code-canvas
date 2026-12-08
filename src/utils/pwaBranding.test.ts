// @vitest-environment jsdom
import { afterEach, expect, it, vi } from "vitest";
import { applyWindowColor, readPwaColors, initializePwaBranding } from "./pwaBranding";

import { dismissPwaThemeUpdate, pwaThemeUpdateSnapshot } from "./pwaThemeUpdate";
const install = vi.hoisted(() => ({ state: "manual" }));
vi.mock("./pwa", () => ({ installState: () => install.state }));
let stopBranding = () => {};

afterEach(() => {
  stopBranding();
  dismissPwaThemeUpdate();
  install.state = "manual";
  vi.unstubAllGlobals();
  document.head.innerHTML = "";
  delete document.documentElement.dataset.palette;
  delete document.documentElement.dataset.mode;
  document.cookie = "cc_pwa_theme=; Path=/; Max-Age=0";
});

it("publishes the device preference and network artwork before requesting a manifest update", () => {
  vi.stubGlobal("getComputedStyle", () => ({ getPropertyValue: () => "#6558bd" }));
  document.head.innerHTML =
    '<link rel="manifest" href="/manifest.webmanifest"><link rel="apple-touch-icon" href="/pwa/icon-180.png"><link rel="apple-touch-startup-image" href="/pwa/splash-1170-2532.png">';
  stopBranding = initializePwaBranding();
  const original = document.querySelector('link[rel="manifest"]');
  expect(document.cookie).toContain("cc_pwa_theme=candy-light");
  document.documentElement.dataset.palette = "forest";
  document.documentElement.dataset.mode = "dark";
  window.dispatchEvent(new Event("cc:appearance-change"));
  expect(document.cookie).toContain("cc_pwa_theme=forest-dark");
  expect(document.querySelector('link[rel="apple-touch-icon"]')?.getAttribute("href")).toBe(
    "/pwa/themes/forest-dark/icon-180.png?v=3",
  );
  expect(
    document.querySelector('link[rel="apple-touch-startup-image"]')?.getAttribute("href"),
  ).toBe("/pwa/themes/forest-dark/splash-1170-2532.png?v=3");
  const updated = document.querySelector<HTMLLinkElement>('link[rel="manifest"]');
  expect(updated).toBe(original);
  expect(updated?.crossOrigin).toBe("use-credentials");
  expect(updated?.getAttribute("href")).toBe("/manifest.webmanifest?theme=forest-dark");
  window.dispatchEvent(new Event("cc:appearance-change"));
  expect(document.querySelector('link[rel="manifest"]')).toBe(updated);
});

it("uses a transparent window chrome color as palettes change", () => {
  const properties: Record<string, string> = {
    "--color-primary": "#2f6df6",
    "--color-brand-surface": "#2f6df6",
    "--color-brand-foreground": "#ffffff",
    "--color-brand-accent": "#ffcf5c",
    "--color-background": "#f6f4ed",
  };
  vi.stubGlobal("getComputedStyle", () => ({
    getPropertyValue: (name: string) => properties[name] ?? "",
  }));
  document.head.innerHTML = '<meta name="theme-color" content="#6558bd">';
  expect(readPwaColors()).toEqual({
    primary: "#2f6df6",
    surface: "#2f6df6",
    ink: "#ffffff",
    accent: "#ffcf5c",
    background: "#f6f4ed",
  });
  applyWindowColor(readPwaColors());
  expect(document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content).toBe(
    "transparent",
  );
  properties["--color-brand-surface"] = "#21192e";
  applyWindowColor(readPwaColors());
  expect(document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.content).toBe(
    "transparent",
  );
});

it("records installed theme changes after syncing branding, but ignores startup and duplicate events", () => {
  install.state = "installed";
  vi.stubGlobal("getComputedStyle", () => ({ getPropertyValue: () => "#6558bd" }));
  document.head.innerHTML = '<link rel="manifest" href="/manifest.webmanifest">';
  stopBranding = initializePwaBranding();
  expect(pwaThemeUpdateSnapshot()).toBeNull();
  document.documentElement.dataset.palette = "forest";
  window.dispatchEvent(new Event("cc:appearance-change"));
  const update = pwaThemeUpdateSnapshot();
  expect(update?.theme).toBe("forest-light");
  expect(update?.read).toBe(false);
  expect(JSON.parse(localStorage.getItem("cc.pwa-theme-update.v1")!)).toEqual(update);
  window.dispatchEvent(new Event("cc:appearance-change"));
  expect(pwaThemeUpdateSnapshot()).toBe(update);
  expect(document.querySelector('link[rel="manifest"]')?.getAttribute("href")).toBe(
    "/manifest.webmanifest?theme=forest-light",
  );
});
