import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Visit, call, WhatsApp or email SMB Traders: ${site.address}.`,
};

export default function ContactPage() {
  const cards = [
    { k: "Call", v: site.phone, href: site.phoneHref, d: "Office line" },
    { k: "WhatsApp", v: site.whatsapp, href: whatsappLink("Assalam o Alaikum SMB Traders,"), d: "Fastest for quotes & photos", ext: true },
    { k: "Email", v: site.email, href: `mailto:${site.email}`, d: "BOQs, drawings & attachments" },
  ];
  return (
    <>
      <PageHero
        code="06"
        eyebrow="Contact"
        title="Talk to the"
        accent="supply desk."
        intro="Send a list, a photo of a nameplate, or just a question. For a full itemised quotation, the quote builder is quickest."
      />
      <section className="wrap py-20">
        <div className="grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-3">
          {cards.map((c) => (
            <a
              key={c.k}
              href={c.href}
              {...(c.ext ? { target: "_blank", rel: "noreferrer" } : {})}
              className="group flex min-h-[260px] flex-col justify-between bg-paper p-8 transition-colors hover:bg-smb hover:text-white"
            >
              <span className="label">{c.k}</span>
              <span>
                <span className="display block break-all text-4xl font-black lg:text-5xl">{c.v}</span>
                <span className="mt-2 block opacity-70">{c.d}</span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-px grid gap-px bg-ink/15 lg:grid-cols-12">
          <div className="bg-ink p-8 text-paper md:p-12 lg:col-span-5">
            <p className="label text-smb-bright">Head office</p>
            <address className="display mt-5 text-5xl font-black not-italic leading-[0.95]">
              Office # 212,
              <br />
              Industrial Town Plaza
            </address>
            <p className="mt-4 text-lg text-paper/75">Opp. SM Science College, Karachi</p>
            <a href={site.mapUrl} target="_blank" rel="noreferrer" className="notch mt-10 inline-block bg-smb px-6 py-4 pr-9 font-semibold hover:bg-smb-bright hover:text-ink">
              Get directions ↗
            </a>
          </div>
          <div className="blueprint relative min-h-[360px] overflow-hidden lg:col-span-7">
            <iframe
              title="SMB Traders location"
              src="https://www.google.com/maps?q=Industrial+Town+Plaza+SM+Science+College+Karachi&output=embed"
              className="absolute inset-0 h-full w-full opacity-90 contrast-[1.05] grayscale"
              loading="lazy"
            />
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t-2 border-ink pt-8 md:flex-row md:items-center">
          <p className="display text-5xl font-black">Have a full list ready?</p>
          <Link href="/quote" className="notch bg-ink px-7 py-5 pr-11 text-lg font-semibold text-paper hover:bg-smb">
            Open the quote builder →
          </Link>
        </div>
      </section>
    </>
  );
}
