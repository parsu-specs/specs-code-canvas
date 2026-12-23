import { readFileSync } from "node:fs";

const baseManifest = JSON.parse(
  readFileSync(new URL("../src/data/pwaManifest.json", import.meta.url), "utf8"),
);
const themes = JSON.parse(
  readFileSync(new URL("../src/data/pwaThemes.json", import.meta.url), "utf8"),
);

// Only the public palette/mode preference is used; no account or authentication state.
export default function handler(request, response) {
  const cookie = request.headers.cookie?.match(/(?:^|;\s*)cc_pwa_theme=([^;]+)/)?.[1];
  // Android's WebAPK service can fetch the manifest without the browser's cookies.
  const requestedTheme = new URL(request.url ?? "/", "https://codecanvas.invalid").searchParams.get(
    "theme",
  );
  // Desktop updaters may revisit the manifest URL saved by an earlier update.
  // Prefer this browser's latest selection over a theme pinned in that URL.
  // Cookie-less WebAPK requests still use the explicit theme.
  const theme = Object.hasOwn(themes, cookie ?? "")
    ? cookie
    : Object.hasOwn(themes, requestedTheme ?? "")
      ? requestedTheme
      : "candy-light";
  const colors = themes[theme];
  // App identity icons are deliberately theme-neutral. Splash artwork and the
  // manifest background can follow the selected theme without changing the icon.
  const icon = (name) => `/pwa/${name}.png?v=4`;
  response.setHeader("Content-Type", "application/manifest+json; charset=utf-8");
  response.setHeader("Cache-Control", "private, no-store");
  response.setHeader("Vary", "Cookie");
  response.end(
    JSON.stringify({
      ...baseManifest,
      // Supporting WebAPKs can make the native navigation area transparent;
      // the app bottom navigation paints the safe-area surface underneath it.
      theme_color: "transparent",
      background_color: colors.background,
      icons: [
        { src: icon("icon-192"), sizes: "192x192", type: "image/png", purpose: "any" },
        { src: icon("icon-512"), sizes: "512x512", type: "image/png", purpose: "any" },
        {
          src: icon("icon-maskable-512"),
          sizes: "512x512",
          type: "image/png",
          purpose: "maskable",
        },
      ],
    }),
  );
}
