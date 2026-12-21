/** Shapes shared by the quote builder (client) and the /api/quote route (server). */

export type RfqLine = {
  sku: string;
  name: string;
  spec: string;
  unit: string;
  category: string;
  qty: number;
  note?: string;
};

type PaintSpec = {
  colours: string[];
  customCode?: string;
  customHex?: string;
  finish: string;
  substrate: string;
  area?: string;
};

export type RfqRequest = {
  contact: { name: string; company?: string; phone: string; email?: string; prefer?: string };
  delivery?: { city?: string; neededBy?: string };
  lines: Pick<RfqLine, "sku" | "name" | "spec" | "unit" | "qty" | "note">[];
  paint?: PaintSpec;
  notes?: string;
  drawingsLink?: string;
};

export type RfqResponse = { ref: string; summary: string } | { error: string };
