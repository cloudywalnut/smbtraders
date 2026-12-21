import { Eyebrow } from "@/components/ui/eyebrow";

const steps = [
  { title: "Send the list", text: "A BOQ, a photo of a nameplate, part numbers, or picks from our catalogue. Mixed categories welcome." },
  { title: "Itemised quote", text: "Brand, spec, unit, lead time and tax on every line. Alternatives flagged, never swapped silently." },
  { title: "Verified & packed", text: "Items are checked against your specification and paints batch-matched before anything leaves." },
  { title: "Delivered, documented", text: "One consolidated delivery with delivery challan, invoice and data sheets where needed." },
];

export function Process() {
  return (
    <section className="ruled">
      <div className="wrap py-24 md:py-32">
        <Eyebrow code="03">How an order moves</Eyebrow>
        <h2 className="headline mt-6 max-w-[18ch] text-5xl md:text-6xl">From your list to your loading bay.</h2>
        <ol className="mt-16 grid gap-6 md:grid-cols-4">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative bg-paper p-7 ring-1 ring-ink/10 transition-transform hover:-translate-y-1"
            >
              <span className="display block text-8xl font-black text-smb/90">0{i + 1}</span>
              <h3 className="display mt-4 text-3xl font-extrabold">{step.title}</h3>
              <p className="mt-3 text-char/85">{step.text}</p>
              {i < steps.length - 1 && (
                <span aria-hidden className="absolute -right-5 top-14 z-10 hidden text-3xl text-smb md:block">▸</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
