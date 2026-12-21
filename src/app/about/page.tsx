import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/sections/cta-band";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Marquee } from "@/components/ui/marquee";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our legacy",
  description:
    "Established in Karachi in 2007, SMB Traders supplies major industries, contractors and traders across Pakistan, guided by one principle: earn trust with business.",
};

export default function AboutPage() {
  return (
    <>
      <section className="grain relative overflow-hidden">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow code="04">Our legacy</Eyebrow>
            <h1 className="display rise mt-8 text-[clamp(4rem,11vw,10rem)] font-black">
              Earn trust
              <br />
              <span className="text-smb">with business.</span>
            </h1>
            <p className="rise mt-8 max-w-xl text-xl leading-relaxed text-char [animation-delay:.12s]">
              SMB Traders was established and registered in {site.founded}, with its main office in
              Karachi. Since then we have provided supplies, support and services to major
              industries, contractors and traders across the region, and built a market trust that
              we guard more carefully than any margin.
            </p>
          </div>
          <div className="relative flex items-center justify-center lg:col-span-5">
            <div className="roof absolute inset-0 bg-smb" />
            <div className="roof absolute inset-3 bg-paper" />
            <Image src="/brand/smb-logo.png" alt="SMB Traders mark" width={432} height={363} className="relative w-3/5 py-16" priority />
            <span className="display absolute bottom-4 right-6 text-8xl font-black text-ink/10">{site.founded}</span>
          </div>
        </div>
      </section>

      <Marquee className="border-y border-ink bg-ink py-5 text-paper" items={["Reliable", "Responsive", "Accountable", "Since 2007", "Karachi"]} />

      <section className="wrap py-24">
        <div className="grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-3">
          {[
            ["Goal", "Customer satisfaction is the ultimate goal of our company."],
            ["Vision", "To be the most trusted name in electrical, mechanical, pneumatic hardware, and industrial & decorative paints trading."],
            ["Objective", "To become one of the leading market share holders in one of the most competitive markets in the world."],
          ].map(([t, d], i) => (
            <div key={t} className="bg-paper p-10">
              <span className="label text-smb">0{i + 1}</span>
              <h2 className="display mt-4 text-6xl font-black">{t}</h2>
              <p className="mt-5 text-lg text-char">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink text-paper">
        <div className="wrap grid gap-14 py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Eyebrow code="M" tone="light">Mission statement</Eyebrow>
            <h2 className="headline mt-6 text-5xl md:text-6xl">There&apos;s a better way to grow.</h2>
          </div>
          <div className="space-y-6 text-xl leading-relaxed text-paper/80 lg:col-span-7">
            <p>
              There&apos;s a notion that to grow a business, you have to be ruthless. We know there&apos;s
              a better way: one where what&apos;s good for the company is also good for the client,
              and for the people on the shop floor who depend on the parts we deliver.
            </p>
            <p>
              It means answering the phone when a line is down. Quoting honestly, even when a
              cheaper option exists. Saying &ldquo;not by Thursday&rdquo; rather than promising and missing.
            </p>
          </div>
        </div>
      </section>

      <section className="wrap py-24">
        <Eyebrow code="T">Our path</Eyebrow>
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4">
          <span className="absolute left-0 right-0 top-[38px] hidden h-0.5 bg-ink/15 md:block" />
          {[
            [String(site.founded), "Registered in Karachi", "SMB Traders opens its main office and begins supplying local industry."],
            ["Growth", "Beyond hardware", "Lines grow from hardware into pipe, valves, flanges, steel, paints, cables, welding and safety supplies."],
            ["Reach", "Four provinces", "Clients served across Sindh, Punjab, Balochistan and Khyber Pakhtunkhwa."],
            ["Today", "Built to be found", "A catalogue and quote builder so clients can see what we supply and request prices online."],
          ].map(([y, t, d]) => (
            <li key={t} className="relative">
              <span className="relative z-10 block w-fit bg-paper pr-4">
                <span className="display text-6xl font-black text-smb">{y}</span>
              </span>
              <h3 className="display mt-6 text-3xl font-extrabold">{t}</h3>
              <p className="mt-2 text-char">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />
    </>
  );
}
