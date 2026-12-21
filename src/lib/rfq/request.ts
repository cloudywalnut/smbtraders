import type { RfqRequest } from "./types";

/** Server-side validation and formatting of quotation requests. */

const MAX_LINES = 200;

/** Trims a value to a string of at most `max` characters; anything else becomes "". */
const text = (value: unknown, max = 300) => (typeof value === "string" ? value.trim().slice(0, max) : "");

type ParseResult = { ok: true; request: RfqRequest } | { ok: false; error: string };

export function parseRfqRequest(body: unknown): ParseResult {
  const b = (body ?? {}) as Partial<RfqRequest>;

  const name = text(b.contact?.name, 120);
  const phone = text(b.contact?.phone, 40);
  if (!name || !phone) {
    return { ok: false, error: "Please give your name and a phone / WhatsApp number." };
  }

  const lines = (Array.isArray(b.lines) ? b.lines : [])
    .filter((l) => typeof l === "object" && l !== null)
    .slice(0, MAX_LINES)
    .map((l) => ({
      sku: text(l.sku, 40),
      name: text(l.name, 160),
      spec: text(l.spec, 160),
      unit: text(l.unit, 12),
      qty: Math.max(1, Math.floor(Number(l.qty)) || 1),
      note: text(l.note, 200) || undefined,
    }));

  const paint = b.paint
    ? {
        colours: (Array.isArray(b.paint.colours) ? b.paint.colours : []).map((c) => text(c, 20)).filter(Boolean),
        customCode: text(b.paint.customCode, 80) || undefined,
        customHex: text(b.paint.customHex, 9) || undefined,
        finish: text(b.paint.finish, 20),
        substrate: text(b.paint.substrate, 40),
        area: text(b.paint.area, 120) || undefined,
      }
    : undefined;

  const notes = text(b.notes, 4000);
  if (lines.length === 0 && !paint && !notes) {
    return { ok: false, error: "Add at least one line, a colour spec, or describe what you need in the notes." };
  }

  return {
    ok: true,
    request: {
      contact: {
        name,
        phone,
        company: text(b.contact?.company, 120) || undefined,
        email: text(b.contact?.email, 120) || undefined,
        prefer: text(b.contact?.prefer, 20) || "WhatsApp",
      },
      delivery: { city: text(b.delivery?.city, 120), neededBy: text(b.delivery?.neededBy, 20) },
      lines,
      paint,
      notes: notes || undefined,
      drawingsLink: text(b.drawingsLink, 400) || undefined,
    },
  };
}

export function createRfqRef() {
  const stamp = Date.now().toString(36).slice(-5).toUpperCase();
  const suffix = Math.floor(Math.random() * 90 + 10);
  return `SMB-RFQ-${stamp}${suffix}`;
}

/** Plain-text summary, used for the confirmation screen and the WhatsApp / email hand-off. */
export function formatRfqSummary(ref: string, r: RfqRequest) {
  const { contact, delivery, lines, paint } = r;
  const out = [
    `Quotation request ${ref}`,
    `From: ${contact.name}${contact.company ? ` · ${contact.company}` : ""}`,
    `Phone: ${contact.phone}${contact.email ? ` · ${contact.email}` : ""}`,
    `Prefers: ${contact.prefer}`,
  ];

  if (delivery?.city || delivery?.neededBy) {
    out.push(`Deliver to: ${delivery.city || "-"} · Needed by: ${delivery.neededBy || "-"}`);
  }

  if (lines.length) {
    out.push("", "LINES");
    lines.forEach((l, i) => {
      const note = l.note ? ` | ${l.note}` : "";
      out.push(`${String(i + 1).padStart(2, "0")}. ${l.name} (${l.spec}) × ${l.qty} ${l.unit}${note}`);
    });
  }

  if (paint) {
    out.push("", "COLOUR & FINISH");
    if (paint.colours.length) out.push(`Shades: ${paint.colours.join(", ")}`);
    if (paint.customCode) out.push(`Code: ${paint.customCode}`);
    if (paint.customHex) out.push(`Match colour: ${paint.customHex}`);
    out.push(`Finish: ${paint.finish} · Substrate: ${paint.substrate}`);
    if (paint.area) out.push(`Area / qty: ${paint.area}`);
  }

  if (r.notes) out.push("", "NOTES", r.notes);
  if (r.drawingsLink) out.push(`Drawings: ${r.drawingsLink}`);

  return out.join("\n");
}
