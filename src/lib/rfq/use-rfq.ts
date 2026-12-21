import { useSyncExternalStore } from "react";
import type { RfqLine } from "./types";

/**
 * The RFQ basket lives in localStorage so it survives navigation and reloads,
 * and stays in sync across tabs. useSyncExternalStore reads it without a provider
 * and renders an empty basket on the server.
 */

const STORAGE_KEY = "smb-rfq-v1";
const CHANGE_EVENT = "smb-rfq-change";
const EMPTY: RfqLine[] = [];

let cachedRaw: string | null = null;
let cachedLines: RfqLine[] = EMPTY;

function readLines(): RfqLine[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedLines = raw ? (JSON.parse(raw) as RfqLine[]) : EMPTY;
    } catch {
      cachedLines = EMPTY;
    }
  }
  return cachedLines;
}

function writeLines(lines: RfqLine[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

const actions = {
  add(line: Omit<RfqLine, "qty"> & { qty?: number }) {
    const lines = readLines();
    if (!lines.some((l) => l.sku === line.sku)) writeLines([...lines, { ...line, qty: line.qty ?? 1 }]);
  },
  remove(sku: string) {
    writeLines(readLines().filter((l) => l.sku !== sku));
  },
  update(sku: string, patch: Partial<RfqLine>) {
    writeLines(readLines().map((l) => (l.sku === sku ? { ...l, ...patch } : l)));
  },
  clear() {
    writeLines(EMPTY);
  },
};

export function useRfq() {
  const lines = useSyncExternalStore(subscribe, readLines, () => EMPTY);
  return {
    lines,
    count: lines.length,
    has: (sku: string) => lines.some((l) => l.sku === sku),
    ...actions,
  };
}
