"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { useRfq } from "@/lib/rfq/use-rfq";

export function Header() {
  const pathname = usePathname();
  const { count } = useRfq();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <div className="bg-ink text-paper/80">
        <div className="wrap label flex items-center justify-between gap-4 py-2">
          <span className="flex items-center gap-2 whitespace-nowrap">
            <span className="blink inline-block size-1.5 rounded-full bg-smb-bright" />
            Est. {site.founded} · Karachi
            <span className="hidden sm:inline">· Supplying {site.provinces.length} provinces</span>
          </span>
          <span className="hidden gap-6 md:flex">
            <a href={site.phoneHref} className="hover:text-smb-bright">{site.phone}</a>
            <a href={`mailto:${site.email}`} className="hover:text-smb-bright">{site.email}</a>
          </span>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled ? "border-ink/15 bg-paper/90 backdrop-blur-md" : "border-transparent bg-paper"
        }`}
      >
        <div className="wrap flex items-center justify-between gap-6 py-3">
          <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
            <Image src="/brand/smb-logo.png" alt="SMB Traders" width={58} height={49} priority />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="display text-[1.55rem] font-black tracking-wide">SMB Traders</span>
              <span className="label mt-1 text-[0.6rem] text-char/70">General Order Suppliers</span>
            </span>
          </Link>

          <nav className="hidden items-center lg:flex" aria-label="Main">
            {nav.map((n) => {
              const active = pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`group relative px-3 py-2 text-[0.92rem] font-medium transition-colors xl:px-4 ${
                    active ? "text-smb" : "hover:text-smb"
                  }`}
                >
                  <span className="label mr-1.5 text-[0.6rem] text-char/45">{n.code}</span>
                  {n.label}
                  <span
                    className={`absolute inset-x-3 -bottom-[13px] h-[3px] bg-smb transition-transform duration-300 xl:inset-x-4 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/quote"
              className="notch relative flex items-center gap-3 bg-smb py-3 pl-4 pr-7 font-semibold text-white transition-colors hover:bg-teal"
            >
              <span className="wide hidden text-sm sm:inline">Request a quote</span>
              <span className="sm:hidden">RFQ</span>
              <span className="label grid min-w-6 place-items-center bg-white/20 px-1.5 py-0.5 text-[0.7rem]">
                {count}
              </span>
            </Link>
            <button
              className="grid size-11 place-items-center border border-ink/20 lg:hidden"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label="Menu"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-5 bg-ink transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-ink/10 bg-paper lg:hidden" aria-label="Mobile">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-ink/10 px-5 py-4"
              >
                <span className="label text-smb">{n.code}</span>
                <span className="display text-4xl font-extrabold">{n.label}</span>
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
