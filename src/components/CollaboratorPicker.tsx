import { Button } from "./Button";
import React, { useMemo, useState } from "react";
import { MagnifyingGlass, X } from "@phosphor-icons/react";
import Avatar from "./Avatar";
import Input from "./Input";
import type { Profile } from "../data/types";

type CollaboratorPickerProps = {
  profiles: Profile[];
  selected: string[];
  onChange: (selected: string[]) => void;
};

/** Search developers, click to add, and remove selected collaborators using their chips. */
export default function CollaboratorPicker({
  profiles,
  selected,
  onChange,
}: CollaboratorPickerProps) {
  const [filter, setFilter] = useState("");
  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const unique = useMemo(() => {
    const seen = new Map<string, Profile>();
    for (const p of profiles) {
      const key = p.name.toLowerCase();
      if (!seen.has(key)) seen.set(key, p);
    }
    return [...seen.values()];
  }, [profiles]);

  const q = filter.trim().toLowerCase();
  const matches = unique
    .filter((p) => !selectedSet.has(p.id) && (!q || p.name.toLowerCase().includes(q)))
    .sort((a, b) => {
      const rank = (p: Profile) => (!q ? 1 : p.name.toLowerCase().startsWith(q) ? 0 : 1);
      return rank(a) - rank(b) || a.name.localeCompare(b.name);
    })
    .slice(0, 8);

  const toggle = (id: string) => {
    onChange(selectedSet.has(id) ? selected.filter((x) => x !== id) : [...selected, id]);
  };

  const selectedProfiles = selected
    .map((id) => unique.find((p) => p.id === id))
    .filter((p): p is Profile => Boolean(p));

  return (
    <div className="rounded-2xl border-2 border-outline bg-surface p-3 pb-0 shadow-toon-control">
      {selectedProfiles.length > 0 && (
        <div className="mb-3 min-w-0 max-w-full">
          <div className="flex min-w-0 max-w-full flex-wrap gap-2">
            {selectedProfiles.map((p) => (
              <span
                key={p.id}
                className="min-w-0 inline-flex items-center gap-1.5 rounded-full border-2 border-outline bg-secondary py-0.5 pl-0.5 pr-1.5 text-xs font-black max-w-full"
              >
                <Avatar name={p.name} palette={p.palette} imageUrl={p.imageUrl} size="sm" />
                <span className="min-w-0 wrap-anywhere">{p.name}</span>
                <Button
                  variant="plain"
                  type="button"
                  onClick={() => toggle(p.id)}
                  aria-label={`Remove ${p.name} as collaborator`}
                  className="rounded-full border border-outline bg-surface p-0.5"
                >
                  <X size={12} weight="bold" />
                </Button>
              </span>
            ))}
          </div>
        </div>
      )}
      <label className="relative block">
        <span className="sr-only">Search developers to add as collaborators</span>
        <MagnifyingGlass
          size={18}
          weight="bold"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
        />
        <Input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Search developers…"
          autoComplete="off"
          className="min-h-12 py-3 pl-10 text-sm"
          variant="ghost"
        />
      </label>
      <ul
        id="collaborator-options"
        role="listbox"
        aria-label="Available collaborators"
        className="scrollbar-minimal -mx-3 mt-3 max-h-52 space-y-1 pb-2 overflow-y-auto border-t-2 border-divider px-3 pt-3"
      >
        {matches.map((p) => (
          <li key={p.id} role="option" aria-selected="false">
            <Button
              variant="menu"
              type="button"
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => toggle(p.id)}
              aria-label={`Add ${p.name} as collaborator`}
              className="min-h-11 gap-2 transition-colors focus:bg-background focus-visible:ring-4 focus-visible:ring-primary/50 focus-visible:ring-offset-0 active:bg-primary active:text-primary-foreground"
            >
              <Avatar name={p.name} palette={p.palette} imageUrl={p.imageUrl} size="sm" />
              <span className="min-w-0">
                <span className="block truncate">{p.name}</span>
                <span className="block truncate text-xs font-bold text-muted">{p.role}</span>
              </span>
            </Button>
          </li>
        ))}
        {matches.length === 0 && (
          <li className="px-2 py-1.5 text-sm font-bold text-muted">No developers match.</li>
        )}
      </ul>
    </div>
  );
}
