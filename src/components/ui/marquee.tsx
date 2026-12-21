type MarqueeProps = { items: string[]; className?: string };

/** Infinite horizontal ticker. The list is rendered twice so the loop is seamless. */
export function Marquee({ items, className = "" }: MarqueeProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee flex w-max" aria-hidden>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="display flex items-center whitespace-nowrap px-6 text-5xl font-extrabold md:text-6xl">
            {item}
            <svg viewBox="0 0 20 14" className="ml-12 h-5 w-7 fill-current opacity-60">
              <path d="M0 14L10 0l10 14h-5l-5-7-5 7z" />
            </svg>
          </span>
        ))}
      </div>
      <p className="sr-only">{items.join(", ")}</p>
    </div>
  );
}
