import { NextResponse } from "next/server";
import { createRfqRef, formatRfqSummary, parseRfqRequest } from "@/lib/rfq/request";
import type { RfqResponse } from "@/lib/rfq/types";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json<RfqResponse>({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = parseRfqRequest(body);
  if (!parsed.ok) {
    return NextResponse.json<RfqResponse>({ error: parsed.error }, { status: 422 });
  }

  const ref = createRfqRef();
  const summary = formatRfqSummary(ref, parsed.request);

  // TODO: deliver to the sales inbox (email API or CRM webhook). Until then the
  // customer forwards the summary via WhatsApp / email from the confirmation screen.
  console.info(`[rfq] ${ref}\n${summary}`);

  return NextResponse.json<RfqResponse>({ ref, summary });
}
