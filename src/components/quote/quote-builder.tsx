"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { isSwatchCode } from "@/lib/paint";
import type { RfqRequest, RfqResponse } from "@/lib/rfq/types";
import { useRfq } from "@/lib/rfq/use-rfq";
import { site } from "@/lib/site";
import { ColourSpec, colourCount, initialColourSpec, type ColourSpecState } from "./colour-spec";
import { FieldLabel, FormSection, fieldClass } from "./form-section";
import { LinesEditor } from "./lines-editor";
import { QuoteSuccess } from "./quote-success";

const contactOptions = ["WhatsApp", "Phone call", "Email"];

type Status = { state: "idle" } | { state: "sending" } | { state: "error"; message: string };

function buildRequest(form: FormData, lines: RfqRequest["lines"], paint: ColourSpecState): RfqRequest {
  const get = (key: string) => String(form.get(key) ?? "");
  return {
    contact: {
      name: get("name"),
      company: get("company"),
      phone: get("phone"),
      email: get("email"),
      prefer: get("prefer"),
    },
    delivery: { city: get("city"), neededBy: get("neededBy") },
    lines,
    paint: paint.enabled
      ? {
          colours: paint.colours,
          customCode: paint.customCode || undefined,
          customHex: paint.includeHex ? paint.hex : undefined,
          finish: paint.finish,
          substrate: paint.substrate,
          area: paint.area || undefined,
        }
      : undefined,
    notes: get("notes"),
    drawingsLink: get("drawings"),
  };
}

/** Four-step request-for-quotation form. Catalogue picks arrive via the RFQ basket. */
export function QuoteBuilder() {
  const { lines, clear } = useRfq();
  const colourParam = useSearchParams().get("colour");
  const [paint, setPaint] = useState(() => initialColourSpec(isSwatchCode(colourParam) ? colourParam : undefined));
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [result, setResult] = useState<{ ref: string; summary: string } | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const request = buildRequest(new FormData(e.currentTarget), lines, paint);

    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });
      const data = (await res.json()) as RfqResponse;
      if ("error" in data) throw new Error(data.error);

      setResult(data);
      clear();
      setStatus({ state: "idle" });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setStatus({ state: "error", message: err instanceof Error ? err.message : "Something went wrong" });
    }
  }

  if (result) return <QuoteSuccess refNumber={result.ref} summary={result.summary} />;

  const colours = colourCount(paint);

  return (
    <form onSubmit={submit} className="wrap pb-24">
      <FormSection
        number="01"
        title="Your lines"
        hint="Items added from the catalogue appear here. Add anything else below, by name, part number or description."
      >
        <LinesEditor />
      </FormSection>

      <FormSection
        number="02"
        title="Colour & finish"
        hint="For paints and coatings. Choose shades from the fan-deck, give us a code, or match any colour."
      >
        <ColourSpec value={paint} onChange={setPaint} />
      </FormSection>

      <FormSection
        number="03"
        title="Specs & design notes"
        hint="Anything our team should know: brands to use or avoid, standards, drawings, delivery constraints."
      >
        <textarea
          name="notes"
          rows={5}
          aria-label="Notes"
          className={`${fieldClass} resize-y border-2 bg-white px-4`}
          placeholder="e.g. Plant shutdown on the 14th: all valves Class 150 flanged, primer to match RAL 7035. Site access after 10pm only."
        />
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          <label className="block">
            <FieldLabel>Drawings / BOQ link</FieldLabel>
            <input name="drawings" className={fieldClass} placeholder="Drive / Dropbox URL" />
          </label>
          <label className="block">
            <FieldLabel>Delivery city / area</FieldLabel>
            <input name="city" className={fieldClass} placeholder="e.g. Korangi, Karachi" />
          </label>
          <label className="block">
            <FieldLabel>Needed by</FieldLabel>
            <input name="neededBy" type="date" className={fieldClass} />
          </label>
        </div>
        <p className="mt-4 text-sm text-char/70">
          Files can be emailed to{" "}
          <a href={`mailto:${site.email}`} className="text-smb underline">
            {site.email}
          </a>{" "}
          with your RFQ reference.
        </p>
      </FormSection>

      <FormSection number="04" title="Where to send the price">
        <div className="grid gap-8 md:grid-cols-2">
          <label className="block">
            <FieldLabel>Your name *</FieldLabel>
            <input name="name" required className={fieldClass} autoComplete="name" />
          </label>
          <label className="block">
            <FieldLabel>Company</FieldLabel>
            <input name="company" className={fieldClass} autoComplete="organization" />
          </label>
          <label className="block">
            <FieldLabel>Phone / WhatsApp *</FieldLabel>
            <input name="phone" required className={fieldClass} autoComplete="tel" placeholder="03xx xxxxxxx" />
          </label>
          <label className="block">
            <FieldLabel>Email</FieldLabel>
            <input name="email" type="email" className={fieldClass} autoComplete="email" />
          </label>
        </div>

        <fieldset className="mt-8">
          <legend className="label mb-3 text-char/70">Preferred contact</legend>
          <div className="flex flex-wrap gap-2">
            {contactOptions.map((option, i) => (
              <label key={option} className="cursor-pointer">
                <input type="radio" name="prefer" value={option} defaultChecked={i === 0} className="peer sr-only" />
                <span className="block border border-ink/25 px-4 py-2.5 font-medium peer-checked:border-ink peer-checked:bg-ink peer-checked:text-paper peer-focus-visible:ring-2 peer-focus-visible:ring-smb">
                  {option}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="mt-12 flex flex-col gap-4 border-t border-ink/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-char/60">
            {lines.length} line{lines.length === 1 ? "" : "s"}
            {paint.enabled && ` · ${colours} colour spec${colours === 1 ? "" : "s"}`}
          </p>
          <button
            type="submit"
            disabled={status.state === "sending"}
            className="notch bg-smb px-8 py-5 pr-12 text-lg font-semibold text-white transition-colors hover:bg-teal disabled:opacity-60"
          >
            {status.state === "sending" ? "Sending…" : "Submit request for quotation →"}
          </button>
        </div>
        {status.state === "error" && (
          <p className="mt-4 bg-red-50 p-4 text-red-800" role="alert">
            {status.message}
          </p>
        )}
      </FormSection>
    </form>
  );
}
