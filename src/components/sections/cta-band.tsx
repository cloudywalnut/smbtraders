import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";

export function CtaBand() {
  return (
    <section className="blueprint text-paper">
      <div className="wrap grid gap-10 py-24 md:grid-cols-12">
        <div className="md:col-span-8">
          <Eyebrow code="RFQ" tone="light">Request for quotation</Eyebrow>
          <h2 className="display mt-6 text-6xl font-black md:text-8xl">
            Send the list.
            <br />
            <span className="text-smb-bright">We&apos;ll send the price.</span>
          </h2>
        </div>
        <div className="flex flex-col justify-end gap-5 md:col-span-4">
          <p className="text-lg text-paper/80">
            Paste a BOQ, attach part numbers, or pick from the catalogue. Every quote comes back
            itemised: brand, spec, lead time and tax on every line.
          </p>
          <Link
            href="/quote"
            className="notch flex items-center justify-between bg-smb px-6 py-5 pr-9 text-lg font-semibold hover:bg-smb-bright hover:text-ink"
          >
            Build your quote <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
