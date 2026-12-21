/** Colour and finish options for paint and coating requests. */

type Swatch = { code: string; name: string; hex: string };

/** Fan-deck shown in the quote builder and on the paints division page. RAL Classic references. */
export const swatches: Swatch[] = [
  { code: "RAL 9010", name: "Pure White", hex: "#f1ece1" },
  { code: "RAL 9001", name: "Cream", hex: "#e9e0d2" },
  { code: "RAL 1015", name: "Light Ivory", hex: "#e6d2b5" },
  { code: "RAL 1003", name: "Signal Yellow", hex: "#f9a900" },
  { code: "RAL 2004", name: "Pure Orange", hex: "#e75b12" },
  { code: "RAL 3020", name: "Traffic Red", hex: "#bb1e10" },
  { code: "RAL 3009", name: "Oxide Red", hex: "#6d342d" },
  { code: "RAL 5015", name: "Sky Blue", hex: "#007cb0" },
  { code: "RAL 5010", name: "Gentian Blue", hex: "#004f7c" },
  { code: "RAL 6018", name: "Yellow Green", hex: "#48a43f" },
  { code: "RAL 6005", name: "Moss Green", hex: "#0f4336" },
  { code: "RAL 7035", name: "Light Grey", hex: "#cbd0cc" },
  { code: "RAL 7032", name: "Pebble Grey", hex: "#b5b0a1" },
  { code: "RAL 7016", name: "Anthracite", hex: "#383e42" },
  { code: "RAL 8017", name: "Chocolate", hex: "#442f29" },
  { code: "RAL 9005", name: "Jet Black", hex: "#0e0e10" },
];

export const finishes = ["Matt", "Eggshell", "Satin", "Semi-gloss", "Gloss", "Textured"];

export const substrates = ["Concrete / plaster", "Mild steel", "Galvanised steel", "Timber", "Existing paint", "Other"];

export function isSwatchCode(code: string | null): code is string {
  return !!code && swatches.some((s) => s.code === code);
}
