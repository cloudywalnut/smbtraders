import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/cta-band";
import { PageHero } from "@/components/sections/page-hero";
import { formatDate, posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Practical writing on industrial procurement, pricing, paint specification and parts quality from SMB Traders, Karachi.",
};

export default function BlogIndex() {
  const [lead, ...rest] = posts;
  return (
    <>
      <PageHero
        code="05"
        eyebrow="The journal"
        title="Notes from the"
        accent="supply line."
        intro="Practical writing for plant managers, procurement teams, contractors and designers: how to buy better, specify clearly and avoid the expensive mistakes."
      />

      <section className="wrap py-20">
        <Link href={`/blog/${lead.slug}`} className="group grid gap-10 border-b-2 border-ink pb-16 lg:grid-cols-12">
          <div className="blueprint relative flex min-h-[320px] items-end p-8 text-paper lg:col-span-6">
            <span className="display absolute right-6 top-4 text-[10rem] font-black leading-none text-paper/10">01</span>
            <span className="label bg-smb px-2 py-1">{lead.tag}</span>
          </div>
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="label text-char/60">
              Latest · {formatDate(lead.date)} · {lead.readMins} min
            </p>
            <h2 className="headline mt-4 text-4xl group-hover:text-smb md:text-5xl">{lead.title}</h2>
            <p className="mt-5 text-lg text-char">{lead.dek}</p>
            <span className="label mt-8 text-smb">Read article →</span>
          </div>
        </Link>

        <div className="divide-y divide-ink/15">
          {rest.map((p, i) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group grid items-baseline gap-4 py-10 md:grid-cols-[80px_160px_1fr_auto]"
            >
              <span className="display text-5xl font-black text-ink/20 group-hover:text-smb">0{i + 2}</span>
              <span className="label text-smb">{p.tag}</span>
              <div>
                <h2 className="headline text-3xl group-hover:text-smb md:text-[2.1rem]">{p.title}</h2>
                <p className="mt-2 max-w-2xl text-char/80">{p.dek}</p>
              </div>
              <span className="label text-char/50">
                {formatDate(p.date)} · {p.readMins} min
              </span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
