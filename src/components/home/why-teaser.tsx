import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";

const comparison = [
  { topic: "Purchase orders", many: "One per vendor", smb: "One" },
  { topic: "Quotations", many: "Inconsistent formats", smb: "Itemised, line by line" },
  { topic: "Delivery", many: "Staggered, unpredictable", smb: "Consolidated, scheduled" },
  { topic: "Accountability", many: "Shared, so no one's", smb: "Single point of contact" },
  { topic: "Spec checking", many: "On your receiving dock", smb: "Before dispatch" },
  { topic: "Pricing power", many: "Small-basket rates", smb: "Cross-category volume" },
];

export function WhyTeaser() {
  return (
    <section className="bg-ink text-paper">
      <div className="wrap grid gap-16 py-24 md:py-32 lg:grid-cols-2">
        <div>
          <Eyebrow code="02" tone="light">Why general order supply</Eyebrow>
          <h2 className="display mt-6 text-7xl font-black md:text-[7.5rem]">
            Ten vendors.
            <br />
            Ten invoices.
            <br />
            <span className="text-paper/30 line-through decoration-smb decoration-[6px]">Ten excuses.</span>
          </h2>
          <p className="mt-8 max-w-lg text-lg text-paper/75">
            Fragmented buying is how maintenance budgets leak: in PO admin, mismatched delivery
            dates and parts nobody owned. A general order supplier closes those gaps.
          </p>
          <Link
            href="/why-general-order"
            className="label mt-10 inline-flex items-center gap-3 border-b border-smb pb-1 text-smb-bright"
          >
            Read the full case →
          </Link>
        </div>

        <table className="self-end text-left">
          <thead className="label text-paper/50">
            <tr className="border-b border-paper/20">
              <th className="w-[38%] pb-3 font-normal" />
              <th className="pb-3 font-normal">Many vendors</th>
              <th className="pb-3 font-normal text-smb-bright">SMB Traders</th>
            </tr>
          </thead>
          <tbody>
            {comparison.map((row) => (
              <tr key={row.topic} className="border-b border-paper/10 align-baseline">
                <th scope="row" className="display py-5 pr-3 text-2xl font-bold">{row.topic}</th>
                <td className="py-5 pr-3 text-paper/45">{row.many}</td>
                <td className="py-5 font-semibold">
                  <span aria-hidden className="mr-2 text-smb-bright">▲</span>
                  {row.smb}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
