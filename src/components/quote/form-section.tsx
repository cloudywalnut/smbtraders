type FormSectionProps = {
  number: string;
  title: string;
  hint?: string;
  children: React.ReactNode;
};

/** Underline-style input used across the quote form. */
export const fieldClass =
  "w-full border-b-2 border-ink/25 bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-char/35 focus:border-smb";

/** Numbered step of the quote form: heading on the left, fields on the right. */
export function FormSection({ number, title, hint, children }: FormSectionProps) {
  return (
    <section className="grid gap-6 border-t-2 border-ink py-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <span className="display text-7xl font-black text-smb">{number}</span>
        <h2 className="display mt-2 text-4xl font-extrabold">{title}</h2>
        {hint && <p className="mt-2 max-w-xs text-char/75">{hint}</p>}
      </div>
      <div className="lg:col-span-8">{children}</div>
    </section>
  );
}

/** Small mono label above a field. */
export function FieldLabel({ children }: { children: React.ReactNode }) {
  return <span className="label text-char/70">{children}</span>;
}
