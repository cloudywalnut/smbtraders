"use client";

import Link from "next/link";
import { useState } from "react";
import { useRfq } from "@/lib/rfq/use-rfq";
import { fieldClass } from "./form-section";

const units = ["pcs", "set", "pair", "metre", "ft", "roll", "kg", "litre", "lot"];
const emptyCustomLine = { name: "", spec: "", qty: "1", unit: "pcs" };

const toQty = (value: string) => Math.max(1, Math.floor(Number(value)) || 1);

/** Lists the lines on the RFQ and lets the visitor add free-text custom lines. */
export function LinesEditor() {
  const { lines, update, remove, add } = useRfq();
  const [custom, setCustom] = useState(emptyCustomLine);

  const addCustom = () => {
    const name = custom.name.trim();
    if (!name) return;
    add({
      sku: `CU-${Date.now().toString(36).toUpperCase()}`,
      name,
      spec: custom.spec.trim() || "As described",
      unit: custom.unit,
      category: "custom",
      qty: toQty(custom.qty),
    });
    setCustom(emptyCustomLine);
  };

  return (
    <>
      {lines.length === 0 ? (
        <div className="mb-6 border-2 border-dashed border-ink/25 p-6">
          <p className="font-semibold">Your RFQ list is empty.</p>
          <p className="text-char/75">
            Add lines from the{" "}
            <Link href="/catalogue" className="text-smb underline">
              catalogue
            </Link>
            , or describe items below.
          </p>
        </div>
      ) : (
        <ul className="mb-8 border-t border-ink/15">
          {lines.map((line) => (
            <li
              key={line.sku}
              className="grid grid-cols-[1fr_auto] gap-x-4 gap-y-3 border-b border-ink/15 py-4 md:grid-cols-[1fr_140px_1fr_auto] md:items-center"
            >
              <div>
                <p className="display text-2xl font-extrabold leading-none">{line.name}</p>
                <p className="mt-1 font-mono text-xs text-char/70">
                  {line.sku} · {line.spec}
                </p>
              </div>
              <label className="flex items-center gap-2 border border-ink/25 bg-white px-3">
                <input
                  type="number"
                  min={1}
                  value={line.qty}
                  onChange={(e) => update(line.sku, { qty: toQty(e.target.value) })}
                  className="w-full py-2 font-mono outline-none"
                  aria-label={`Quantity for ${line.name}`}
                />
                <span className="label text-char/60">{line.unit}</span>
              </label>
              <input
                value={line.note ?? ""}
                onChange={(e) => update(line.sku, { note: e.target.value })}
                placeholder="Brand / size / notes (optional)"
                aria-label={`Notes for ${line.name}`}
                className="col-span-2 border-b border-ink/20 bg-transparent py-2 outline-none focus:border-smb md:col-span-1"
              />
              <button
                type="button"
                onClick={() => remove(line.sku)}
                className="label row-start-1 text-char/50 hover:text-red-700 md:row-auto"
                aria-label={`Remove ${line.name}`}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="bg-paper-2 p-5 md:p-6">
        <p className="label mb-3 text-char/70">+ Add a custom line</p>
        <div className="grid gap-4 md:grid-cols-[1.3fr_1.3fr_.6fr_.6fr_auto] md:items-end">
          <input
            className={fieldClass}
            placeholder={'Item (e.g. Gate valve 6" 150#)'}
            aria-label="Item"
            value={custom.name}
            onChange={(e) => setCustom({ ...custom, name: e.target.value })}
          />
          <input
            className={fieldClass}
            placeholder="Spec / size / brand"
            aria-label="Specification"
            value={custom.spec}
            onChange={(e) => setCustom({ ...custom, spec: e.target.value })}
          />
          <input
            className={fieldClass}
            type="number"
            min={1}
            aria-label="Quantity"
            value={custom.qty}
            onChange={(e) => setCustom({ ...custom, qty: e.target.value })}
          />
          <select
            className={fieldClass}
            aria-label="Unit"
            value={custom.unit}
            onChange={(e) => setCustom({ ...custom, unit: e.target.value })}
          >
            {units.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
          <button type="button" onClick={addCustom} className="label bg-ink px-4 py-3.5 text-paper hover:bg-smb">
            Add line
          </button>
        </div>
      </div>
    </>
  );
}
