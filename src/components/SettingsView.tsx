import { userFacingError } from "../utils/userFacingError";
import { PasswordSkeleton } from "./Skeleton";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ArrowCounterClockwise,
  Eye,
  EyeSlash,
  Flask,
  Headset,
  LockKey,
  Palette,
  Scales,
} from "@phosphor-icons/react";
import { Button, ButtonLink } from "./Button";
import Modal from "./Modal";
import LegalDocuments from "./LegalDocuments";
import { CONTACT_EMAIL } from "../data/team";
import Input from "./Input";

import AppearanceControl from "./AppearanceControl";
import SoundControl from "./SoundControl";
import InstallApp from "./InstallApp";
import FluidTextControl from "../experiments/fluidText";
import BoldTextControl from "../experiments/boldText";
import FontStyleControl from "../experiments/fontStyle";
import ScrollbarsControl from "../experiments/scrollbars";
import NoBordersControl from "../experiments/noBorders";
import SoftEdgesControl from "../experiments/softEdges";
import GlassThemeControl from "../experiments/glassTheme";
import HalloweenThemeControl from "../experiments/halloweenTheme";
import { appearanceSnapshot, subscribeAppearance } from "../utils/appearance";
import { palettesForMode } from "../utils/darkPalettes";
import { loadPalette, PALETTES, resolvePalette } from "../utils/palette";
import { getAuthRepo } from "../data/factory";
import { useAuth } from "../auth/authContext";
import type { Profile } from "../data/types";

const isLocalMode =
  ((import.meta.env.VITE_DATA_SOURCE as string | undefined) ?? "local") === "local";

/**
 * Device settings. Sound mute lives here (persisted per browser).
 * The demo-data reset only applies to the localStorage backend.
 */
function PasswordForm({ mode, onSaved }: { mode: "add" | "change"; onSaved: () => void }) {
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setError(null);
    setSaving(true);
    try {
      await getAuthRepo().updatePassword(password);
      setPassword("");
      setDone(true);
      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save password.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={save} className="mt-4 space-y-3">
      <p className="text-sm font-bold text-muted">
        {mode === "add"
          ? "Set a password to unlock email sign-in as well (Google sign-in keeps working)."
          : "Set a new password for email sign-in."}
      </p>
      <label className="block">
        <span className="sr-only">{mode === "add" ? "Choose a password" : "New password"}</span>
        <span className="relative block">
          <Input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type={show ? "text" : "password"}
            autoComplete="new-password"
            minLength={6}
            placeholder="At least 6 characters"
            className="pr-12"
            required
          />
          <Button
            variant="plain"
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Hide password" : "Show password"}
            aria-pressed={show}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
          >
            {show ? <EyeSlash size={21} weight="bold" /> : <Eye size={21} weight="bold" />}
          </Button>
        </span>
      </label>
      {error && (
        <p role="alert" className="text-sm font-bold">
          {userFacingError(error)}
        </p>
      )}
      {done && (
        <p role="status" className="text-sm font-bold">
          Password saved — you can now sign in with email too.
        </p>
      )}
      <Button type="submit" disabled={saving}>
        {saving ? "Saving…" : mode === "add" ? "Add password" : "Save new password"}
      </Button>
    </form>
  );
}

export default function SettingsView({
  profile,
  hasPassword,
  onPasswordUpdated,
}: {
  profile: Profile | null;
  /** Null while the sign-in method check is loading — form hidden meanwhile. */
  hasPassword: boolean | null;
  onPasswordUpdated: () => void;
}) {
  const { user, updatePalette } = useAuth();
  const appearance = useSyncExternalStore(
    subscribeAppearance,
    appearanceSnapshot,
    () => "system:light",
  );
  const mode = appearance.endsWith(":dark") ? "dark" : "light";
  const palettes = palettesForMode(mode, PALETTES);
  const [palette, setPaletteState] = useState(() => loadPalette());
  const [paletteError, setPaletteError] = useState<string | null>(null);
  const [armReset, setArmReset] = useState(false);
  const [experimentalOpen, setExperimentalOpen] = useState(false);

  // Follow the account choice when it arrives (e.g. fresh sign in on a new
  // device); otherwise keep the device choice.
  useEffect(() => {
    setPaletteState(resolvePalette(profile?.palette));
  }, [user?.id, profile?.palette]);

  const pickPalette = async (id: string) => {
    if (id === palette) return;
    setPaletteState(id);
    setPaletteError(null);
    try {
      await updatePalette(id);
      setPaletteError(null);
    } catch (e) {
      setPaletteState(loadPalette());
      setPaletteError(e instanceof Error ? e.message : "Could not save palette.");
    }
  };

  const resetDemo = async () => {
    const { resetLocalData } = await import("../data/local/localApps");
    resetLocalData();
    window.location.reload();
  };

  return (
    <>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,24rem)]">
        <div className="space-y-6 motion-safe:*:animate-content-in">
          <section className="toon-card bg-panel p-6 pt-10 sm:p-8 sm:pt-12">
            <div className="min-w-0 flex items-center gap-2 max-w-full">
              <LockKey size={22} weight="duotone" aria-hidden="true" />
              <h2 className="text-2xl font-black">Sign-in & password</h2>
            </div>
            {hasPassword === null ? (
              <PasswordSkeleton />
            ) : (
              <PasswordForm mode={hasPassword ? "change" : "add"} onSaved={onPasswordUpdated} />
            )}
          </section>
          <section className="toon-card bg-panel p-6 pt-10 sm:p-8 sm:pt-12">
            <div className="min-w-0 flex items-center gap-2 max-w-full">
              <Palette size={22} weight="duotone" aria-hidden="true" />
              <h2 className="text-2xl font-black">Website theme</h2>
            </div>
            <h3 className="mt-4 text-base font-black">Appearance</h3>
            <p className="mt-1 text-sm font-bold text-muted">
              Choose light or dark, or follow your system.{" "}
              {user ? "Saved to your account." : "Saved on this device."}
            </p>
            <AppearanceControl />
            <h3 className="mt-6 text-base font-black">
              {mode === "dark" ? "Dark palettes" : "Light palettes"}
            </h3>
            <p className="mt-2 text-sm font-bold text-muted">
              {mode === "dark"
                ? "Rich dark surfaces with carefully chosen accents."
                : "Soft paper surfaces with playful color accents."}{" "}
            </p>
            {paletteError && (
              <p role="alert" className="mt-2 text-sm font-bold">
                {userFacingError(paletteError)}
              </p>
            )}
            <div
              className="min-w-0 mt-4 grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-3 max-w-full"
              role="group"
              aria-label="Website theme"
            >
              {palettes.map((p) => {
                const active = palette === p.id;
                return (
                  <Button
                    variant="plain"
                    key={p.id}
                    type="button"
                    onClick={() => void pickPalette(p.id)}
                    aria-pressed={active}
                    className={`min-w-0 flex flex-wrap items-center gap-3 rounded-xl border-[3px] p-3 text-left ${active ? "border-outline bg-secondary shadow-toon-control" : "border-divider bg-surface hover:bg-background"} max-w-full`}
                  >
                    <span
                      className="min-w-0 flex shrink-0 -space-x-1.5 max-w-full"
                      aria-hidden="true"
                    >
                      {p.swatches.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="h-6 w-6 rounded-full border-2 border-outline"
                        />
                      ))}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-black">{p.label}</span>
                      <span className="block text-xs font-bold text-muted">
                        {active ? "In use" : "Tap to apply"}
                      </span>
                    </span>
                  </Button>
                );
              })}
            </div>
          </section>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-[calc(var(--spacing-header)+1.5rem)]">
          <SoundControl />
          <InstallApp />
          <section className="toon-card bg-panel p-6 pt-10 sm:p-8 sm:pt-12">
            <div className="min-w-0 flex items-center gap-2 max-w-full">
              <Headset size={22} weight="duotone" aria-hidden="true" />
              <h2 className="text-2xl font-black">Customer support</h2>
            </div>
            <p className="mt-2 text-sm font-bold text-muted">
              Get in touch with the CodeCanvas team if you need help or want to report an issue.
            </p>
            <ButtonLink
              variant="secondary"
              size="small"
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 no-underline"
            >
              Contact support
            </ButtonLink>
          </section>
          <section className="toon-card bg-panel p-6 pt-10 sm:p-8 sm:pt-12">
            <div className="min-w-0 flex items-center gap-2 max-w-full">
              <Scales size={22} weight="duotone" aria-hidden="true" />
              <h2 className="text-2xl font-black">Legal and licensing</h2>
            </div>
            <p className="mt-2 text-sm font-bold text-muted">
              CodeCanvas is released under the BSD 3-Clause License. It allows redistribution and
              modification, including commercial use, when the license conditions and notices are
              preserved.
            </p>
            <div className="mt-4">
              <LegalDocuments />
            </div>
          </section>
          <section className="toon-card bg-panel p-6">
            <div className="min-w-0 flex items-center gap-2 max-w-full">
              <Flask size={22} weight="duotone" aria-hidden="true" />
              <h2 className="text-xl font-black">Experimental</h2>
            </div>
            <p className="mt-2 text-sm font-bold text-muted">
              Try optional interface experiments. These settings may change or be removed.
            </p>
            <Button
              variant="outline"
              size="small"
              type="button"
              className="mt-4"
              onClick={() => setExperimentalOpen(true)}
              aria-haspopup="dialog"
            >
              Open experiments
            </Button>
          </section>

          {isLocalMode && (
            <section className="toon-card bg-panel p-6 pt-10 sm:p-8 sm:pt-12">
              <div className="min-w-0 flex items-center gap-2 max-w-full">
                <ArrowCounterClockwise size={22} weight="duotone" aria-hidden="true" />
                <h2 className="text-2xl font-black">Demo data</h2>
              </div>
              <p className="mt-2 text-sm font-bold text-muted">
                Clear locally stored projects, likes, feedback, and Feed posts on this browser. Your
                account stays signed in.
              </p>
              {!armReset ? (
                <Button
                  variant="surface"
                  size="small"
                  type="button"
                  onClick={() => setArmReset(true)}
                  className="mt-4"
                >
                  Reset demo data
                </Button>
              ) : (
                <div
                  role="alert"
                  className="mt-4 rounded-xl border-2 border-dashed border-divider p-3"
                >
                  <p className="text-sm font-black">Clear all local projects and activity?</p>
                  <div className="min-w-0 mt-3 flex flex-wrap gap-3 max-w-full">
                    <Button variant="destructive" size="small" type="button" onClick={resetDemo}>
                      Yes, reset it
                    </Button>
                    <Button
                      variant="surface"
                      size="small"
                      type="button"
                      onClick={() => setArmReset(false)}
                    >
                      Keep it
                    </Button>
                  </div>
                </div>
              )}
            </section>
          )}
        </aside>
      </div>
      {experimentalOpen && (
        <Modal
          id="experimental-settings"
          title="Experimental settings"
          description="Optional interface experiments. Changes apply immediately and may change over time."
          onClose={() => setExperimentalOpen(false)}
        >
          <div className="grid grid-cols-1 gap-x-6 gap-y-4 sm:grid-cols-2">
            <FluidTextControl />
            <BoldTextControl />
            <NoBordersControl />
            <ScrollbarsControl />
            <SoftEdgesControl />
            <GlassThemeControl />
            <HalloweenThemeControl />
          </div>
          <FontStyleControl />
        </Modal>
      )}
    </>
  );
}
