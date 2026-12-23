/** Keep the tab monogram fixed so the app identity never follows the UI theme. */
export function initializeFavicon(): void {
  const icon = document.querySelector<HTMLLinkElement>("#cc-favicon");
  if (icon) icon.href = "/favicon.svg";
}
