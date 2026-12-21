import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToQuote } from "@/components/catalogue/add-to-quote";
import { CtaBand } from "@/components/sections/cta-band";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Glyph } from "@/components/ui/glyph";
import { categories, getCategory } from "@/lib/catalogue";
import { swatches } from "@/lib/paint";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/catalogue/[category]">): Promise<Metadata> {
  const { category } = await params;
  const c = getCategory(category);
  return c ? { title: `${c.name} supplies`, description: c.blurb } : {};
}

export default async function CategoryPage({ params }: PageProps<"/catalogue/[category]">) {
  const { category } = await params;
  const c = getCategory(category);
  if (!c) notFound();

  const idx = categories.findIndex((x) => x.slug === c.slug);
  const next = categories[(idx + 1) % categories.length];

  return (
    <>
      <section className="grain relative overflow-hidden border-b border-ink/10">
        <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="label text-char/60">
              <Link href="/catalogue" className="hover:text-smb">Catalogue</Link> / {c.code}
            </p>
            <h1 className="display rise mt-6 text-[clamp(4rem,12vw,11rem)] font-black">{c.name}</h1>
            <p className="rise mt-6 max-w-2xl text-xl leading-relaxed text-char [animation-delay:.1s]">{c.blurb}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {c.sectors.map((s) => (
                <span key={s} className="label border border-ink/25 px-3 py-1.5">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div className="relative flex items-center justify-center lg:col-span-4">
            <div className="roof absolute inset-x-6 bottom-0 top-6 opacity-15" style={{ background: c.accent }} />
            <Glyph code={c.code} className="relative h-56 w-56 text-ink" />
          </div>
        </div>
      </section>

      <section className="wrap py-16 md:py-24">
        <Eyebrow code={c.code}>{c.items.length} catalogue lines</Eyebrow>
        <div className="mt-10 grid gap-px border border-ink/15 bg-ink/15 md:grid-cols-2">
          {c.items.map((i) => (
            <article key={i.sku} className="group relative flex flex-col bg-paper p-8 transition-colors hover:bg-white">
              <div className="flex items-center justify-between">
                <span className="label text-char/50">{i.sku}</span>
                <span className="label text-char/50">per {i.unit}</span>
              </div>
              <h2 className="display mt-5 text-4xl font-extrabold md:text-5xl">{i.name}</h2>
              <p className="mt-3 font-mono text-sm text-char">{i.spec}</p>
              <div className="mt-8 flex items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {i.tags?.map((t) => (
                    <span key={t} className="label bg-paper-2 px-2 py-1 text-[0.6rem]">
                      {t}
                    </span>
                  ))}
                </div>
                <AddToQuote item={i} category={c.slug} />
              </div>
              <span className="absolute left-0 top-0 h-full w-1 scale-y-0 transition-transform group-hover:scale-y-100" style={{ background: c.accent }} />
            </article>
          ))}
          <Link
            href="/quote"
            className="flex flex-col justify-between bg-ink p-8 text-paper transition-colors hover:bg-teal"
          >
            <span className="label text-smb-bright">Custom / unlisted</span>
            <span className="headline mt-6 text-4xl">
              Need a specific make, size or part number?
            </span>
            <span className="label mt-8">Send it with your RFQ →</span>
          </Link>
        </div>
      </section>

      {c.colourMatched && (
        <section className="border-y border-ink/10 bg-paper-2">
          <div className="wrap py-16">
            <Eyebrow code="RAL">Colour matched to your drawing</Eyebrow>
            <div className="mt-8 flex h-40 overflow-hidden">
              {swatches.map((s) => (
                <Link
                  key={s.code}
                  href={`/quote?colour=${encodeURIComponent(s.code)}`}
                  className="group relative flex-1 transition-[flex] duration-500 hover:flex-[4]"
                  style={{ background: s.hex }}
                  title={`${s.code} ${s.name}`}
                >
                  <span className="label absolute bottom-3 left-3 whitespace-nowrap bg-paper px-2 py-1 opacity-0 transition-opacity group-hover:opacity-100">
                    {s.code} · {s.name}
                  </span>
                </Link>
              ))}
            </div>
            <p className="mt-4 max-w-xl text-char">
              Pick a shade to start a colour quote, or give us any RAL, NCS or manufacturer card code.
              We tint, batch-match and supply the full system.
            </p>
          </div>
        </section>
      )}

      <section className="wrap py-14">
        <Link href={`/catalogue/${next.slug}`} className="group flex items-end justify-between border-t-2 border-ink pt-6">
          <span>
            <span className="label text-char/60">Next division · {next.code}</span>
            <span className="display mt-2 block text-6xl font-black group-hover:text-smb md:text-8xl">{next.name}</span>
          </span>
          <span className="display text-6xl transition-transform group-hover:translate-x-3 md:text-8xl">→</span>
        </Link>
      </section>

      <CtaBand />
    </>
  );
}
