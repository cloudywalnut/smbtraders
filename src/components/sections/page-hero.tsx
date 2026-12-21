import { Eyebrow } from "@/components/ui/eyebrow";

type PageHeroProps = {
  code: string;
  eyebrow: string;
  title: string;
  /** Trailing words rendered in brand green. */
  accent?: string;
  intro: string;
};

export function PageHero({ code, eyebrow, title, accent, intro }: PageHeroProps) {
  return (
    <section className="grain relative overflow-hidden border-b border-ink/10">
      <div className="wrap py-16 md:py-24">
        <Eyebrow code={code}>{eyebrow}</Eyebrow>
        <h1 className="display rise mt-8 max-w-[14ch] text-[clamp(3.6rem,10vw,9.5rem)] font-black">
          {title} {accent && <span className="text-smb">{accent}</span>}
        </h1>
        <p className="rise mt-8 max-w-2xl text-xl leading-relaxed text-char [animation-delay:.12s]">{intro}</p>
      </div>
      <RoofMark />
    </section>
  );
}

/** Oversized outline of the SMB roof mark, bleeding off the bottom-right corner. */
function RoofMark() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 400 200"
      className="pointer-events-none absolute -right-24 bottom-0 hidden w-[44vw] max-w-[640px] text-ink/[0.06] md:block"
    >
      <path d="M0 200V80L200 0l200 80v120h-60V110L200 50 60 110v90z" fill="currentColor" />
    </svg>
  );
}
