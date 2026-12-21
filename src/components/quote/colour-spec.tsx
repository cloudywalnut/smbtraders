"use client";

import { finishes, substrates, swatches } from "@/lib/paint";
import { FieldLabel, fieldClass } from "./form-section";

export type ColourSpecState = {
  enabled: boolean;
  colours: string[];
  customCode: string;
  hex: string;
  includeHex: boolean;
  finish: string;
  substrate: string;
  area: string;
};

export function initialColourSpec(preselected?: string): ColourSpecState {
  return {
    enabled: !!preselected,
    colours: preselected ? [preselected] : [],
    customCode: "",
    hex: "#01a459",
    includeHex: false,
    finish: finishes[0],
    substrate: substrates[0],
    area: "",
  };
}

/** Number of distinct colour references in the spec (fan-deck picks + custom code + custom hex). */
export function colourCount(spec: ColourSpecState) {
  return spec.colours.length + (spec.customCode ? 1 : 0) + (spec.includeHex ? 1 : 0);
}

type ColourSpecProps = {
  value: ColourSpecState;
  onChange: (next: ColourSpecState) => void;
};

/** Paint and coating spec: RAL fan-deck, custom code or colour, finish, substrate and area. */
export function ColourSpec({ value, onChange }: ColourSpecProps) {
  const set = (patch: Partial<ColourSpecState>) => onChange({ ...value, ...patch });

  const toggleColour = (code: string) =>
    set({
      colours: value.colours.includes(code) ? value.colours.filter((c) => c !== code) : [...value.colours, code],
    });

  return (
    <>
      <label className="flex cursor-pointer items-center gap-4">
        <span className={`relative h-8 w-14 rounded-full transition-colors ${value.enabled ? "bg-smb" : "bg-ink/20"}`}>
          <span
            className={`absolute top-1 size-6 rounded-full bg-white shadow transition-all ${value.enabled ? "left-7" : "left-1"}`}
          />
        </span>
        <input
          type="checkbox"
          className="sr-only"
          checked={value.enabled}
          onChange={(e) => set({ enabled: e.target.checked })}
        />
        <span className="text-lg font-semibold">This request includes paint or coatings</span>
      </label>

      {value.enabled && (
        <div className="mt-8 space-y-10">
          <div>
            <p className="label mb-4 text-char/70">
              RAL fan-deck · tap to select ({value.colours.length} chosen)
            </p>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {swatches.map((s, i) => {
                const selected = value.colours.includes(s.code);
                return (
                  <button
                    type="button"
                    key={s.code}
                    onClick={() => toggleColour(s.code)}
                    aria-pressed={selected}
                    aria-label={`${s.code} ${s.name}`}
                    className={`relative aspect-[3/4] text-left transition-all duration-300 ${
                      selected ? "-translate-y-3 ring-4 ring-ink ring-offset-2 ring-offset-paper" : "hover:-translate-y-1.5"
                    }`}
                    // Fan the unselected cards slightly, like a physical shade deck.
                    style={{ background: s.hex, rotate: selected ? "0deg" : `${(i % 8) - 3.5}deg` }}
                  >
                    <span className="absolute inset-x-0 bottom-0 bg-white/95 px-1.5 py-1">
                      <span className="label block text-[0.55rem] leading-tight">{s.code}</span>
                      <span className="block truncate text-[0.65rem] text-char/70">{s.name}</span>
                    </span>
                    {selected && (
                      <span aria-hidden className="absolute right-1.5 top-1.5 grid size-5 place-items-center bg-ink text-xs text-paper">
                        ✓
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <label className="block">
              <FieldLabel>Other code (RAL / NCS / shade card)</FieldLabel>
              <input
                className={fieldClass}
                value={value.customCode}
                onChange={(e) => set({ customCode: e.target.value })}
                placeholder="e.g. NCS S 1005-Y20R, ICI 30YY 56/060"
              />
            </label>
            <div>
              <FieldLabel>Match a custom colour</FieldLabel>
              <div className="mt-2 flex items-center gap-4">
                <label
                  className="relative size-14 shrink-0 cursor-pointer overflow-hidden ring-2 ring-ink/20"
                  style={{ background: value.hex }}
                >
                  <input
                    type="color"
                    value={value.hex}
                    onChange={(e) => set({ hex: e.target.value, includeHex: true })}
                    className="absolute inset-0 cursor-pointer opacity-0"
                    aria-label="Pick colour"
                  />
                </label>
                <input
                  className={`${fieldClass} font-mono uppercase`}
                  value={value.hex}
                  aria-label="Colour hex value"
                  onChange={(e) => set({ hex: e.target.value, includeHex: true })}
                />
                <label className="label flex shrink-0 items-center gap-2">
                  <input
                    type="checkbox"
                    checked={value.includeHex}
                    onChange={(e) => set({ includeHex: e.target.checked })}
                    className="accent-smb"
                  />
                  Include
                </label>
              </div>
            </div>
          </div>

          <fieldset>
            <legend className="label mb-3 text-char/70">Finish / sheen</legend>
            <div className="flex flex-wrap gap-2">
              {finishes.map((f) => (
                <button
                  type="button"
                  key={f}
                  onClick={() => set({ finish: f })}
                  aria-pressed={value.finish === f}
                  className={`border px-4 py-2.5 font-medium transition-colors ${
                    value.finish === f ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-8 md:grid-cols-2">
            <label className="block">
              <FieldLabel>Substrate</FieldLabel>
              <select className={fieldClass} value={value.substrate} onChange={(e) => set({ substrate: e.target.value })}>
                {substrates.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <FieldLabel>Approx. area or quantity</FieldLabel>
              <input
                className={fieldClass}
                value={value.area}
                onChange={(e) => set({ area: e.target.value })}
                placeholder="e.g. 2,400 sq ft, two coats / 200 L"
              />
            </label>
          </div>
        </div>
      )}
    </>
  );
}
