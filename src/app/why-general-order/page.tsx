import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Why general order supply",
  description:
    "Why consolidating industrial procurement with one general order supplier saves time, money and downtime, and why Karachi's facilities choose SMB Traders.",
};

const costs = [
  { k: "PO admin", many: 10, one: 1, unit: "purchase orders" },
  { k: "Invoices to reconcile", many: 10, one: 1, unit: "invoices" },
  { k: "People to chase", many: 10, one: 1, unit: "contacts" },
  { k: "Delivery windows", many: 7, one: 1, unit: "schedules" },
];

const reasons = [
  {
    t: "Your time back",
    d: "One requirement list, one quotation, one PO, one GRN. Procurement stops being a part-time job for your maintenance engineer.",
  },
  {
    t: "Fewer stoppages",
    d: "A shutdown is only as fast as the slowest part. Consolidated sourcing means one schedule to manage, and someone whose job is to make it hold.",
  },
  {
    t: "Better rates",
    d: "Volume across pipe, valves, steel, paint and electrical gives us buying power that small single-category orders never get. That margin comes back to you.",
  },
  {
    t: "Spec discipline",
    d: "Items are checked against your specification before dispatch, not discovered wrong on your receiving dock. Alternatives are flagged on the quote, never swapped silently.",
  },
  {
    t: "Clean paperwork",
    d: "Consistent itemised quotations and invoices, tax shown separately, so finance can audit a month of purchasing in an afternoon.",
  },
  {
    t: "Single accountability",
    d: "When something is wrong, there's one number to call and one team that owns the fix. No finger-pointing between vendors.",
  },
];

export default function WhyPage() {
  return (
    <>
      <PageHero
        code="02"
        eyebrow="The case for general order supply"
        title="Buy like a"
        accent="single line item."
        intro="Most facilities don't buy one thing in huge volume. They buy hundreds of things in small and medium quantities, across many categories. That is exactly the purchasing pattern a general order supplier is built for."
      />

      {/* Visual comparison */}
      <section className="wrap py-24">
        <Eyebrow code="A">A typical shutdown job, two ways</Eyebrow>
        <div className="mt-12 space-y-10">
          {costs.map((c) => (
            <div key={c.k} className="grid items-center gap-4 md:grid-cols-[220px_1fr]">
              <p className="display text-3xl font-extrabold">{c.k}</p>
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="flex gap-1">
                    {Array.from({ length: c.many }).map((_, i) => (
                      <span key={i} className="h-7 w-5 bg-ink/25 md:w-8" />
                    ))}
                  </div>
                  <span className="label text-char/60">{c.many} {c.unit} · many vendors</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="h-7 w-5 bg-smb md:w-8" />
                  <span className="label text-smb">{c.one} · SMB Traders</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="label mt-8 text-char/50">Illustrative: a mixed pipe, valve, flange, paint, cable &amp; PPE requirement.</p>
      </section>

      <section className="bg-ink text-paper">
        <div className="wrap py-24">
          <Eyebrow code="B" tone="light">Six reasons it works</Eyebrow>
          <div className="mt-14 grid gap-px bg-paper/10 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <div key={r.t} className="group bg-ink p-8 transition-colors hover:bg-teal-deep md:p-10">
                <span className="label text-smb-bright">{String(i + 1).padStart(2, "0")}</span>
                <h2 className="display mt-6 text-5xl font-black">{r.t}</h2>
                <p className="mt-4 text-paper/70">{r.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-14 py-24 lg:grid-cols-2">
        <div>
          <Eyebrow code="C">Honest about the trade-offs</Eyebrow>
          <h2 className="headline mt-6 text-5xl md:text-6xl">When should you go direct?</h2>
        </div>
        <div className="space-y-6 text-lg text-char">
          <p>
            If you buy one specialised item in very large, repeat volume, a direct manufacturer
            contract may beat any trader. We will tell you so if that&apos;s your situation.
          </p>
          <p>
            For everything else (the mixed, urgent, multi-category reality of running a plant,
            a hotel or a construction site), a general order supplier with real relationships
            across categories is faster, cheaper in total, and far less work.
          </p>
          <p className="border-l-[6px] border-smb pl-5 font-semibold text-ink">
            That has been SMB Traders&apos; work since 2007: turning a drawer full of visiting cards into
            one dependable supply line.
          </p>
          <Link href="/blog/one-supplier-vs-ten-vendors" className="label inline-block border-b border-smb pb-1 text-smb">
            Read: the hidden cost of fragmented procurement →
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
