import { DivisionCard } from "@/components/catalogue/division-card";
import { Eyebrow } from "@/components/ui/eyebrow";
import { categories, divisionWord } from "@/lib/catalogue";

/** On a 3-column grid, stretch the final card so the last row has no empty cells. */
const lastCardSpan = ["", "lg:col-span-3", "lg:col-span-2"][categories.length % 3];

export function Divisions() {
  return (
    <section className="wrap py-24 md:py-32">
      <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <Eyebrow code="01">The catalogue</Eyebrow>
          <h2 className="display mt-6 max-w-[17ch] text-7xl font-black md:text-8xl">
            {divisionWord()} divisions. One supplier.
          </h2>
        </div>
        <p className="max-w-md text-lg text-char">
          Each division is run like a specialist shop, with part numbers, specs and data sheets,
          but quoted, packed and invoiced together.
        </p>
      </div>

      <div className="mt-16 grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => (
          <DivisionCard key={c.slug} category={c} className={i === categories.length - 1 ? lastCardSpan : ""} />
        ))}
      </div>
    </section>
  );
}
