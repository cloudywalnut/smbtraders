import Image from "next/image";
import Link from "next/link";
import { categories } from "@/lib/catalogue";
import { nav, site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="h-1.5 bg-smb" />
      <div className="wrap pt-20">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label text-smb-bright">{site.principle}</p>
            <p className="display mt-4 text-6xl font-black md:text-7xl">
              One list in.
              <br />
              <span className="text-smb">One delivery out.</span>
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote" className="notch bg-smb px-6 py-4 pr-9 font-semibold hover:bg-smb-bright hover:text-ink">
                Start a quotation →
              </Link>
              <a
                href={whatsappLink("Assalam o Alaikum SMB Traders, I'd like a quotation.")}
                target="_blank"
                rel="noreferrer"
                className="border border-paper/30 px-6 py-4 font-semibold hover:border-smb-bright hover:text-smb-bright"
              >
                WhatsApp us
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <p className="label mb-5 text-paper/50">Divisions</p>
            <ul className="space-y-2.5">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/catalogue/${c.slug}`} className="hover:text-smb-bright">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="label mb-5 text-paper/50">Company</p>
            <ul className="space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="hover:text-smb-bright">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="label mb-5 text-paper/50">Head office</p>
            <address className="not-italic leading-relaxed text-paper/85">
              {site.address}
            </address>
            <a href={site.mapUrl} target="_blank" rel="noreferrer" className="label mt-3 inline-block text-smb-bright">
              Open in Maps ↗
            </a>
            <div className="mt-6 space-y-1.5">
              <a className="block hover:text-smb-bright" href={site.phoneHref}>T · {site.phone}</a>
              <a className="block hover:text-smb-bright" href={whatsappLink("")} target="_blank" rel="noreferrer">W · {site.whatsapp}</a>
              <a className="block hover:text-smb-bright" href={`mailto:${site.email}`}>E · {site.email}</a>
            </div>
          </div>
        </div>

        <div className="@container relative mt-24 select-none">
          <p
            aria-hidden
            className="display pointer-events-none whitespace-nowrap text-center text-[length:20cqw] font-black leading-[0.75] text-paper/[0.06]"
          >
            SMB TRADERS
          </p>
          <Image
            src="/brand/smb-logo.png"
            alt=""
            width={120}
            height={101}
            className="absolute left-1/2 top-1/2 w-[clamp(2.5rem,8cqw,7rem)] -translate-x-1/2 -translate-y-1/2 brightness-0 invert"
          />
        </div>

        <div className="label flex flex-col gap-2 border-t border-paper/15 py-6 text-paper/50 md:flex-row md:justify-between">
          <span>© {site.founded}–present {site.name}. All rights reserved.</span>
          <span>Karachi · Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
