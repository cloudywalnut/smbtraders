import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { allItems, categories } from "@/lib/catalogue";
import { site } from "@/lib/site";

const stats = [
  { value: String(site.founded), label: "Registered in Karachi" },
  { value: String(categories.length).padStart(2, "0"), label: "Supply divisions under one roof" },
  { value: String(site.provinces.length).padStart(2, "0"), label: "Provinces served nationwide" },
  { value: "01", label: "Invoice for your whole list" },
];

export function Hero() {
  return (
    <section className="grain relative overflow-hidden">
      <div className="wrap grid gap-12 pb-16 pt-12 lg:grid-cols-12 lg:pb-24 lg:pt-20">
        <div className="lg:col-span-7">
          <Eyebrow code="SMB">General order suppliers · Karachi · Since {site.founded}</Eyebrow>
          <h1 className="display mt-8 text-[clamp(4rem,8.4vw,8.6rem)] font-black">
            <span className="rise block">Tailored</span>
            <span className="rise block [animation-delay:.08s]">supplies for</span>
            <span className="rise block text-smb [animation-delay:.16s]">
              every industry<span className="text-ink">.</span>
            </span>
          </h1>
          <p className="rise mt-8 max-w-xl text-xl leading-relaxed text-char [animation-delay:.24s]">
            GI, MS and SS pipe, valves, flanges and fittings, steel sheet, paints, cables, welding
            and safety supplies. One requirement list, one itemised quotation, one accountable
            delivery.
          </p>
          <div className="rise mt-10 flex flex-wrap items-center gap-4 [animation-delay:.32s]">
            <Link
              href="/quote"
              className="notch bg-ink px-7 py-5 pr-11 text-lg font-semibold text-paper transition-colors hover:bg-smb"
            >
              Request a quotation →
            </Link>
            <Link href="/catalogue" className="group flex items-center gap-3 px-2 py-4 text-lg font-semibold">
              <span className="border-b-2 border-smb pb-0.5">Browse the catalogue</span>
              <span className="label text-char/50 transition-colors group-hover:text-smb">
                {allItems.length} lines · {categories.length} divisions
              </span>
            </Link>
          </div>
        </div>
        <HeroPhoto />
      </div>

      <div className="wrap">
        <dl className="grid grid-cols-2 border-t-2 border-ink md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-7 pr-4 ${i % 2 === 1 ? "border-l border-ink/15 pl-5" : ""} ${i > 0 ? "md:border-l md:border-ink/15 md:pl-8" : ""}`}
            >
              <dt className="label text-char/60">{s.label}</dt>
              <dd className="display mt-2 text-6xl font-black md:text-7xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Supply-aisle photo framed in the SMB roof shape, with two floating fact cards. */
function HeroPhoto() {
  return (
    <figure className="rise relative [animation-delay:.3s] lg:col-span-5">
      <div className="roof relative aspect-[4/5] overflow-hidden bg-char">
        <Image
          src="/images/supply-aisle.jpg"
          alt="A packed supply aisle stacked with paint buckets, pipes, rollers, fittings and bagged materials"
          fill
          priority
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover object-[50%_60%] transition-transform duration-[2s] hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
        <figcaption className="absolute inset-x-0 bottom-0 p-6 text-paper md:p-8">
          <p className="label text-smb-bright">Under one roof</p>
          <p className="headline mt-2 max-w-[22ch] text-2xl md:text-[1.7rem]">
            Paints, pipes, fittings, PPE and the parts in between.
          </p>
        </figcaption>
      </div>
      <div className="absolute -left-4 top-[42%] hidden bg-smb px-5 py-4 text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,.45)] md:block lg:-left-10">
        <p className="label text-[0.62rem] text-white/85">Trusted in Karachi since</p>
        <p className="display mt-1 text-5xl font-black">{site.founded}</p>
      </div>
      <div className="absolute -right-3 top-[18%] hidden border border-ink/10 bg-paper px-4 py-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,.35)] md:block lg:-right-6">
        <p className="label text-[0.62rem] text-char/60">One quotation for</p>
        <p className="mt-1 font-semibold">{categories.length} supply divisions</p>
      </div>
    </figure>
  );
}
