import type { Metadata } from "next";
import Link from "next/link";
import { ClientWall } from "@/components/sections/client-wall";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { Eyebrow } from "@/components/ui/eyebrow";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing & trust",
  description:
    "How SMB Traders prices: itemised quotations, tax shown separately, volume rates and clear validity. The principles that have kept clients with us since 2007.",
};

const quoteLines = [
  ["01", "MS seamless pipe 4\" Sch 40", "ASTM A106 Gr B", "240 ft", "Ex-stock"],
  ["02", "Gate valve 6\" Class 150, flanged", "Equivalent offered ▲", "6 pcs", "3 days"],
  ["03", "SORF flange 6\" Class 150", "As specified", "24 pcs", "Ex-stock"],
  ["04", "Red oxide primer", "Batch-matched", "400 L", "2 days"],
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        code="03"
        eyebrow="Pricing & trust"
        title="A price you can"
        accent="hold us to."
        intro="We don't publish a price list. In Pakistan, industrial prices move with the rupee, import duties and manufacturer revisions, and a stale list helps no one. Instead, every enquiry gets a fresh, itemised quotation built to your exact quantities."
      />

      {/* Anatomy of a quote */}
      <section className="wrap py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow code="A">Anatomy of our quotation</Eyebrow>
            <h2 className="display mt-6 text-6xl font-black">Every line, in the open.</h2>
            <ul className="mt-8 space-y-4 text-char">
              {[
                "Make & model, or an equivalent clearly flagged",
                "Full specification, not a vague description",
                "Unit, quantity, unit rate and line total",
                "Sales tax shown separately",
                "Lead time per line",
                "Validity period stated up front",
              ].map((t) => (
                <li key={t} className="flex gap-3 border-t border-ink/15 pt-4">
                  <span className="text-smb">▲</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-8">
            <div className="relative rotate-[-0.6deg] bg-white p-6 shadow-[0_30px_60px_-25px_rgba(0,0,0,.35)] ring-1 ring-ink/10 md:p-10">
              <div className="flex items-start justify-between border-b-2 border-ink pb-5">
                <div>
                  <p className="display text-4xl font-black">Quotation</p>
                  <p className="label mt-1 text-char/60">Ref SMB-Q-SAMPLE · Valid 7 days</p>
                </div>
                <p className="label text-right text-char/60">
                  {site.name}
                  <br />
                  Karachi
                </p>
              </div>
              <div className="label mt-5 hidden grid-cols-[40px_1.6fr_1.2fr_.7fr_.7fr] gap-3 text-[0.62rem] text-char/50 sm:grid">
                <span>#</span><span>Description</span><span>Make / note</span><span>Qty</span><span>Lead</span>
              </div>
              {quoteLines.map((l) => (
                <div key={l[0]} className="grid grid-cols-[40px_1fr] gap-x-3 border-b border-dashed border-ink/20 py-3.5 font-mono text-sm sm:grid-cols-[40px_1.6fr_1.2fr_.7fr_.7fr]">
                  <span className="text-char/50">{l[0]}</span>
                  <span className="font-medium">{l[1]}</span>
                  <span className={`col-start-2 sm:col-start-auto ${l[2].includes("▲") ? "text-teal" : "text-char/70"}`}>{l[2]}</span>
                  <span className="col-start-2 sm:col-start-auto">{l[3]}</span>
                  <span className="col-start-2 text-smb sm:col-start-auto">{l[4]}</span>
                </div>
              ))}
              <div className="mt-6 flex flex-col items-end gap-1 font-mono text-sm">
                <span className="text-char/60">Sub-total · PKR ———</span>
                <span className="text-char/60">Sales tax (shown separately) · PKR ———</span>
                <span className="mt-2 border-t-2 border-ink pt-2 text-base font-semibold">Total · PKR ———</span>
              </div>
              <span className="display absolute -right-3 -top-5 rotate-6 border-4 border-smb px-3 py-1 text-2xl font-black text-smb md:-right-6 md:text-3xl">
                Sample
              </span>
            </div>
            <p className="label mt-6 text-char/50">Illustrative layout. Rates are quoted per enquiry.</p>
          </div>
        </div>
      </section>

      {/* Pricing principles */}
      <section className="bg-teal-deep text-paper">
        <div className="wrap py-24">
          <Eyebrow code="B" tone="light">How we keep pricing fair</Eyebrow>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Volume-aware", "Larger and repeat requirements earn better rates. Our cross-category buying power is passed back to you."],
              ["No silent swaps", "If we propose a different make to hit your budget, it is flagged on the line with the reason."],
              ["Clear validity", "Rates tied to the exchange rate or a manufacturer revision say so, and say how long they hold."],
              ["Account terms", "Established corporate clients can discuss credit terms and scheduled supply agreements."],
            ].map(([t, d]) => (
              <div key={t} className="border-t-2 border-smb-bright pt-6">
                <h3 className="display text-4xl font-black">{t}</h3>
                <p className="mt-3 text-paper/75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="wrap py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow code="C">Trust, earned since {site.founded}</Eyebrow>
            <h2 className="headline mt-6 text-5xl md:text-[3.4rem]">Trust is a delivery note that matches the invoice.</h2>
            <p className="mt-6 text-lg text-char">
              Hospitality groups, an airline, energy and industrial companies rely on SMB Traders for
              their sites, across Sindh, Punjab, Balochistan and Khyber Pakhtunkhwa. Not because we
              are the loudest supplier, but because what arrives is what was quoted.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-px bg-ink/15">
              {[
                ["Genuine sourcing", "Established distribution channels"],
                ["Pre-dispatch checks", "Against your specification"],
                ["Documentation", "Data sheets & certificates on request"],
                ["One accountable team", "From quote to delivery"],
              ].map(([t, d]) => (
                <div key={t} className="bg-paper p-5">
                  <p className="font-semibold">{t}</p>
                  <p className="text-sm text-char/70">{d}</p>
                </div>
              ))}
            </div>
            <Link href="/blog/how-to-read-an-industrial-quotation" className="label mt-8 inline-block border-b border-smb pb-1 text-smb">
              Read: how to read an industrial quotation →
            </Link>
          </div>
          <div className="lg:col-span-7">
            <ClientWall />
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
