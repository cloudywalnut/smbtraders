import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { CatalogueBrowser } from "@/components/catalogue/catalogue-browser";
import { divisionWord } from "@/lib/catalogue";

export const metadata: Metadata = {
  title: "Catalogue",
  description:
    "Browse SMB Traders' supply lines: GI, MS and SS pipe, valves, flanges and fittings, steel sheet and sections, paints and coatings, cables and electrical, welding and safety, fasteners, tools and facility supplies.",
};

export default function CataloguePage() {
  return (
    <>
      <PageHero
        code="01"
        eyebrow="Catalogue · Spec sheet index"
        title="Everything your site"
        accent="runs on."
        intro={`Our most-requested lines across ${divisionWord().toLowerCase()} divisions, led by pipe, valves, flanges and paint. Add anything to your RFQ, set quantities later, and we'll come back with an itemised price. Not listed? We source to part number.`}
      />
      <CatalogueBrowser />
      <CtaBand />
    </>
  );
}
