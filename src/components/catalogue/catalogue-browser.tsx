"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { allItems, categories, type CatalogueItem } from "@/lib/catalogue";
import { Glyph } from "@/components/ui/glyph";
import { AddToQuote } from "./add-to-quote";

const ALL = "all";
const filters = [{ slug: ALL, code: "∗", name: "All" }, ...categories];

function matches(item: CatalogueItem, term: string) {
  const haystack = `${item.name} ${item.spec} ${item.sku} ${item.categoryName} ${item.tags?.join(" ") ?? ""}`;
  return haystack.toLowerCase().includes(term);
}

/** Searchable, filterable index of every catalogue line. */
export function CatalogueBrowser() {
  const [query, setQuery] = useState("");
  const [division, setDivision] = useState(ALL);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return allItems.filter(
      (item) => (division === ALL || item.category === division) && (!term || matches(item, term)),
    );
  }, [query, division]);

  return (
    <div className="wrap py-14">
      <div className="sticky top-[84px] z-30 -mx-5 border-b border-ink/15 bg-paper/95 px-5 py-4 backdrop-blur md:-mx-10 md:px-10">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="flex flex-1 items-center gap-3 border-2 border-ink bg-white px-4">
            <span className="label text-char/50">Search</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. gate valve, SORF flange, Sch 40, enamel, 7018…"
              className="w-full bg-transparent py-3.5 text-lg outline-none placeholder:text-char/35"
            />
            {query && (
              <button type="button" onClick={() => setQuery("")} className="label text-char/50 hover:text-ink">
                Clear
              </button>
            )}
          </label>
          <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
            {filters.map((f) => {
              const active = division === f.slug;
              return (
                <button
                  key={f.slug}
                  type="button"
                  onClick={() => setDivision(f.slug)}
                  aria-pressed={active}
                  className={`label shrink-0 border px-3 py-2.5 transition-colors ${
                    active ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink"
                  }`}
                >
                  <span className={active ? "text-smb-bright" : "text-smb"}>{f.code}</span> {f.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="label mt-8 text-char/60" aria-live="polite">
        {results.length} line{results.length === 1 ? "" : "s"} · Prices on request, quoted to your quantity
      </p>

      {results.length > 0 ? (
        <ul className="mt-4 border-t-2 border-ink">
          {results.map((item) => (
            <ResultRow key={item.sku} item={item} />
          ))}
        </ul>
      ) : (
        <NoResults query={query} />
      )}
    </div>
  );
}

function ResultRow({ item }: { item: CatalogueItem }) {
  return (
    <li className="group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 border-b border-ink/15 py-5 transition-colors hover:bg-paper-2 md:grid-cols-[110px_56px_1.4fr_1.4fr_90px_auto] md:px-3">
      <span className="label text-char/60">{item.sku}</span>
      <Glyph code={item.categoryCode} className="hidden size-10 text-ink/50 group-hover:text-smb md:block" />
      <div className="col-span-2 md:col-span-1">
        <p className="display text-3xl font-extrabold leading-none">{item.name}</p>
        <Link
          href={`/catalogue/${item.category}`}
          className="label mt-1.5 inline-block text-[0.62rem] text-smb hover:underline"
        >
          {item.categoryName}
        </Link>
      </div>
      <p className="col-span-2 font-mono text-sm text-char md:col-span-1">{item.spec}</p>
      <span className="label hidden text-char/60 md:block">per {item.unit}</span>
      <div className="col-span-2 md:col-span-1 md:justify-self-end">
        <AddToQuote item={item} category={item.category} />
      </div>
    </li>
  );
}

function NoResults({ query }: { query: string }) {
  return (
    <div className="mt-10 border-2 border-dashed border-ink/25 p-10 text-center">
      <p className="display text-5xl font-black">Not listed ≠ not available.</p>
      <p className="mx-auto mt-3 max-w-lg text-char">
        Our catalogue shows our most-requested lines. Send us the part number or a description and
        we&apos;ll source it.
      </p>
      <Link href="/quote" className="notch mt-6 inline-block bg-smb px-6 py-3.5 pr-9 font-semibold text-white">
        Request “{query || "a custom item"}” →
      </Link>
    </div>
  );
}
