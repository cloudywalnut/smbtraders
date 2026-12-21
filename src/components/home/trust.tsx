import Link from "next/link";
import { ClientWall } from "@/components/sections/client-wall";
import { Eyebrow } from "@/components/ui/eyebrow";
import { site } from "@/lib/site";

const pillars = [
  { title: "Reliable", text: "Genuine parts through established channels, checked against your spec before dispatch." },
  { title: "Responsive", text: "Quotes turned around fast, and a real person on the phone when a line is down." },
  { title: "Accountable", text: "One supplier for the whole list. If something is wrong, there is one number to call." },
];

function listProvinces() {
  const p = site.provinces;
  return `${p.slice(0, -1).join(", ")} and ${p.at(-1)}`;
}

export function Trust() {
  return (
    <section className="wrap py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow code="04">Trusted on site</Eyebrow>
          <h2 className="headline mt-6 text-5xl md:text-[3.4rem]">The names that keep calling back.</h2>
          <p className="mt-6 text-lg text-char">
            Hotels, airlines, energy companies and manufacturers, served from Karachi across{" "}
            {listProvinces()}.
          </p>
          <figure className="mt-10 border-l-[6px] border-smb pl-6">
            <blockquote className="headline text-2xl font-medium italic">
              &ldquo;Customer satisfaction is the ultimate goal of our company.&rdquo;
            </blockquote>
            <figcaption className="label mt-4 text-char/60">SMB Traders · Founding statement</figcaption>
          </figure>
        </div>
        <div className="lg:col-span-8">
          <ClientWall />
          <div className="mt-px grid gap-px bg-ink/15 sm:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="bg-paper-2 p-7">
                <h3 className="display text-4xl font-black text-teal">{p.title}</h3>
                <p className="mt-3 text-char">{p.text}</p>
              </div>
            ))}
          </div>
          <Link
            href="/pricing-and-trust"
            className="label mt-8 inline-flex items-center gap-3 border-b border-smb pb-1 text-smb"
          >
            How we price, and why clients trust it →
          </Link>
        </div>
      </div>
    </section>
  );
}
