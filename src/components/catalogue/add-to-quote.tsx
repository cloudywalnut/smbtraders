"use client";

import type { Item } from "@/lib/catalogue";
import { useRfq } from "@/lib/rfq/use-rfq";

type AddToQuoteProps = { item: Item; category: string };

/** Toggles a catalogue item on or off the visitor's RFQ list. */
export function AddToQuote({ item, category }: AddToQuoteProps) {
  const { has, add, remove } = useRfq();
  const added = has(item.sku);

  const toggle = () =>
    added
      ? remove(item.sku)
      : add({ sku: item.sku, name: item.name, spec: item.spec, unit: item.unit, category });

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={added}
      className={`label inline-flex items-center gap-2 px-3 py-2 transition-colors ${
        added ? "bg-smb text-white" : "border border-ink/80 hover:bg-ink hover:text-paper"
      }`}
    >
      <span aria-hidden className={`grid size-4 place-items-center border ${added ? "border-white" : "border-current"}`}>
        {added ? "✓" : "+"}
      </span>
      {added ? "On your RFQ" : "Add to quote"}
    </button>
  );
}
