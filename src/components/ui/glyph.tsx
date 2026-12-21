/** Hand-drawn technical glyphs for each supply division. Stroke-only, scale freely. */
export function Glyph({ code, className = "" }: { code: string; className?: string }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden {...common}>
      {/* Pipes & tubes: stacked pipe ends */}
      {code === "PT" && (
        <>
          <circle cx="18" cy="42" r="11" />
          <circle cx="18" cy="42" r="7" />
          <circle cx="44" cy="42" r="11" />
          <circle cx="44" cy="42" r="7" />
          <circle cx="31" cy="21" r="11" />
          <circle cx="31" cy="21" r="7" />
          <path d="M4 58h56" />
        </>
      )}
      {/* Valves: gate valve with handwheel */}
      {code === "VL" && (
        <>
          <ellipse cx="32" cy="9" rx="13" ry="3.5" />
          <path d="M32 9v14" />
          <path d="M26 23h12v6H26z" />
          <path d="M20 29h24l4 8-4 8H20l-4-8z" />
          <path d="M4 33h12v8H4zM48 33h12v8H48z" />
          <path d="M8 31v12M56 31v12" />
        </>
      )}
      {/* Flanges & fittings: flange face with bolt holes + elbow */}
      {code === "FF" && (
        <>
          <circle cx="26" cy="30" r="20" />
          <circle cx="26" cy="30" r="9" />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <circle key={i} cx={26 + Math.cos(a) * 15} cy={30 + Math.sin(a) * 15} r="2" />;
          })}
          <path d="M46 52a12 12 0 0 1 12-12M46 60a20 20 0 0 1 12-17" />
        </>
      )}
      {/* Steel & sheets: I-beam over stacked plates */}
      {code === "SS" && (
        <>
          <path d="M12 6h40v6H36v16h16v6H12v-6h16V12H12z" />
          <path d="M6 42l8-4h44l-8 4z" />
          <path d="M6 48l8-4h44l-8 4z" />
          <path d="M6 54l8-4h44l-8 4z" />
        </>
      )}
      {/* Paints & coatings: tin with lid and brush */}
      {code === "PC" && (
        <>
          <ellipse cx="26" cy="22" rx="18" ry="5" />
          <path d="M8 22v28c0 3 8 5 18 5s18-2 18-5V22" />
          <path d="M8 34c0 3 8 5 18 5s18-2 18-5" />
          <path d="M16 18c2-7 18-7 20 0" />
          <path d="M50 6l6 6-14 16-6-6z" />
          <path d="M36 22l-3 6" />
        </>
      )}
      {/* Cables & electrical: cable drum + bolt */}
      {code === "EL" && (
        <>
          <circle cx="28" cy="34" r="22" />
          <circle cx="28" cy="34" r="8" />
          <circle cx="28" cy="34" r="15" strokeDasharray="3 3" />
          <path d="M50 34c6 0 8 6 8 12v12" />
          <path d="M44 6l-6 10h7l-5 9" />
        </>
      )}
      {/* Welding & safety: hard hat + electrode spark */}
      {code === "WS" && (
        <>
          <path d="M8 40c0-13 9-23 20-23s20 10 20 23" />
          <path d="M3 40h50v5H3z" />
          <path d="M23 18v-4h10v4M28 14v26" />
          <path d="M44 62l14-22" />
          <path d="M58 40l2-6M58 40l5-3M58 40l-1-6" />
        </>
      )}
      {/* Fasteners, hoses & tools: bolt + spanner */}
      {code === "FT" && (
        <>
          <path d="M10 8h18l4 6-4 6H10l-4-6z" />
          <path d="M14 20v34M24 20v34M14 26l10 4M14 34l10 4M14 42l10 4" />
          <path d="M14 54h10" />
          <path d="M40 58l14-30" />
          <path d="M50 22a8 8 0 1 1 10 8l-3-5-5 1z" />
        </>
      )}
      {/* Fire safety: extinguisher with hose */}
      {code === "FR" && (
        <>
          <rect x="20" y="20" width="20" height="38" rx="9" />
          <path d="M26 20v-6h8v6" />
          <path d="M24 10h14l6 4" />
          <path d="M34 14c10 0 16 6 16 16v12l-4 6" />
          <path d="M20 34h20" />
          <path d="M44 6l4 3M48 2v5" />
        </>
      )}
      {/* Mechanical & pneumatic: bearing */}
      {code === "MP" && (
        <>
          <circle cx="32" cy="32" r="26" />
          <circle cx="32" cy="32" r="18" />
          <circle cx="32" cy="32" r="10" />
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2;
            return <circle key={i} cx={32 + Math.cos(a) * 22} cy={32 + Math.sin(a) * 22} r="3" />;
          })}
        </>
      )}
      {/* Facility & housekeeping: spray bottle + bucket */}
      {code === "FS" && (
        <>
          <path d="M16 20h12l4 8v28H12V28z" />
          <path d="M18 20v-6h8v6M26 14h8l2 4" />
          <path d="M40 10l4-2M40 16h5M40 22l4 2" />
          <path d="M38 36h22l-3 20H41z" />
          <path d="M38 36c2-8 20-8 22 0" />
        </>
      )}
    </svg>
  );
}
