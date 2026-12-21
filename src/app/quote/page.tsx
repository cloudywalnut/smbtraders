import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/sections/page-hero";
import { QuoteBuilder } from "@/components/quote/quote-builder";

export const metadata: Metadata = {
  title: "Request a quotation",
  description:
    "Send SMB Traders your requirement list (parts, quantities, paint colours, finishes and design notes) and receive an itemised quotation.",
};

export default function QuotePage() {
  return (
    <>
      <PageHero
        code="RFQ"
        eyebrow="Request for quotation"
        title="Build your"
        accent="quote."
        intro="Mixed lists welcome: switchgear next to safety shoes next to 600 litres of RAL 9010. Tell us what, how many, which colour and finish, and by when. We'll do the rest."
      />
      <Suspense fallback={<div className="wrap h-96 animate-pulse" />}>
        <QuoteBuilder />
      </Suspense>
    </>
  );
}
