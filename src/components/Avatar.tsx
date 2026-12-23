import { useSyncExternalStore } from "react";
import { isSafeImageUrl } from "../utils/urls";
import { profilePaletteFor } from "../utils/profilePalette";
import { appearanceSnapshot, subscribeAppearance } from "../utils/appearance";

type AvatarProps = {
  name: string;
  /** Account-wide palette used for this profile's initials. */
  palette?: string;
  imageUrl?: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
};

const sizes = {
  sm: "h-8 w-8 shrink-0 text-xs",
  md: "h-14 w-14 text-lg",
  lg: "h-20 w-20 text-2xl",
  xl: "h-32 w-32 text-4xl",
} as const;

export function initials(name: string): string {
  return (name.match(/\p{L}[\p{L}\p{M}]*/gu) ?? [])
    .map((part) => Array.from(part)[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export default function Avatar({
  name,
  palette,
  imageUrl,
  size = "md",
  className = "",
}: AvatarProps) {
  const appearance = useSyncExternalStore(
    subscribeAppearance,
    appearanceSnapshot,
    () => "system:light",
  );
  const mode = appearance.endsWith(":dark") ? "dark" : "light";
  if (imageUrl && isSafeImageUrl(imageUrl)) {
    return (
      <img
        src={imageUrl}
        alt={`${name}'s profile`}
        loading="lazy"
        className={`${sizes[size]} shrink-0 rounded-full border-[3px] border-outline object-cover ${className}`}
      />
    );
  }
  const colors = profilePaletteFor(palette, mode);
  return (
    <span
      aria-hidden="true"
      className={`min-w-0 flex ${sizes[size]} shrink-0 items-center justify-center rounded-full border-[3px] border-outline text-center font-black leading-none ${className} max-w-full`}
      style={{ backgroundColor: colors.primary, color: colors.foreground }}
    >
      {initials(name)}
    </span>
  );
}
