type EyebrowProps = {
  code?: string;
  tone?: "dark" | "light";
  children: React.ReactNode;
};

/** Small mono section label with an optional green code chip, e.g. "01 — The catalogue". */
export function Eyebrow({ code, tone = "dark", children }: EyebrowProps) {
  return (
    <p className={`label flex items-center gap-3 ${tone === "light" ? "text-paper/70" : "text-char/70"}`}>
      {code && <span className="bg-smb px-1.5 py-0.5 text-white">{code}</span>}
      <span className="h-px w-8 bg-current opacity-50" />
      {children}
    </p>
  );
}
