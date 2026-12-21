import Link from "next/link";
import type { Category } from "@/lib/catalogue";
import { Glyph } from "@/components/ui/glyph";

type DivisionCardProps = { category: Category; className?: string };

/** Catalogue division tile: glyph, name and line count. Turns dark with the division's accent on hover. */
export function DivisionCard({ category: c, className = "" }: DivisionCardProps) {
  return (
    <Link
      href={`/catalogue/${c.slug}`}
      style={{ "--accent": c.accent } as React.CSSProperties}
      className={`group relative flex min-h-[380px] flex-col overflow-hidden bg-paper p-8 transition-colors duration-500 hover:bg-ink hover:text-paper ${className}`}
    >
      <span className="absolute inset-x-0 bottom-0 h-1.5 origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-start justify-between">
        <span className="label">
          {c.code} / {String(c.items.length).padStart(2, "0")} lines
        </span>
        <span aria-hidden className="text-2xl transition-transform duration-500 group-hover:-rotate-45">
          →
        </span>
      </div>
      <Glyph
        code={c.code}
        className="my-auto h-28 w-28 self-center text-ink/70 transition-all duration-500 group-hover:scale-110 group-hover:text-[var(--accent)]"
      />
      <div>
        <h3 className="display text-5xl font-extrabold">{c.name}</h3>
        <p className="mt-2 text-char/80 group-hover:text-paper/70">{c.short}</p>
      </div>
    </Link>
  );
}
