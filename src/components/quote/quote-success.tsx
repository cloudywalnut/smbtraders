import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";

type QuoteSuccessProps = { refNumber: string; summary: string };

/** Confirmation screen with one-tap hand-off of the summary via WhatsApp or email. */
export function QuoteSuccess({ refNumber, summary }: QuoteSuccessProps) {
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Quotation request ${refNumber}`)}&body=${encodeURIComponent(summary)}`;

  return (
    <div className="wrap py-20">
      <div className="relative overflow-hidden bg-ink p-8 text-paper md:p-14">
        <p className="label text-smb-bright">RFQ received</p>
        <p className="display mt-4 text-[clamp(3.5rem,9vw,8rem)] font-black">{refNumber}</p>
        <p className="mt-4 max-w-xl text-lg text-paper/75">
          Keep this reference. Our team will review your list and come back with an itemised
          quotation. For the fastest response, send the summary to us on WhatsApp now.
        </p>
        <pre className="mt-8 max-h-72 overflow-auto whitespace-pre-wrap border border-paper/15 bg-black/30 p-5 font-mono text-xs text-paper/80">
          {summary}
        </pre>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={whatsappLink(summary)}
            target="_blank"
            rel="noreferrer"
            className="notch bg-smb px-6 py-4 pr-9 font-semibold hover:bg-smb-bright hover:text-ink"
          >
            Send on WhatsApp →
          </a>
          <a href={mailto} className="border border-paper/30 px-6 py-4 font-semibold hover:border-smb-bright">
            Email with attachments
          </a>
          <Link href="/catalogue" className="px-6 py-4 font-semibold text-paper/70 hover:text-paper">
            Back to catalogue
          </Link>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-smb" />
      </div>
    </div>
  );
}
