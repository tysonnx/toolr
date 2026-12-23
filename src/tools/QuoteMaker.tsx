"use client";
import { useState } from "react";
import { Printer } from "lucide-react";
import { escapeHtml, printSafeHtml } from "@/lib/safeHtml";

export default function QuoteMaker() {
  const [vendor, setVendor] = useState("Toolr Digital Services");
  const [client, setClient] = useState("Northwind Labs");
  const [quoteNo, setQuoteNo] = useState("QTE-108");
  const [validDays, setValidDays] = useState(30);
  const [lines, setLines] = useState("Discovery & Wireframes, 1200\nNext.js Implementation, 3400\nQA & Launch Support, 600");
  const [notes, setNotes] = useState("50% deposit due upon acceptance. Balance on delivery.");

  const items = lines.split("\n").map((l) => l.split(",")).filter((p) => p[0]?.trim()).map((p) => ({ name: p[0].trim(), cost: Number(p[1]) || 0 }));
  const total = items.reduce((s, i) => s + i.cost, 0);

  const printQuote = () => {
    const rows = items.map((i) => `<tr><td style="padding:8px;border-bottom:1px solid #ddd">${escapeHtml(i.name)}</td><td style="padding:8px;border-bottom:1px solid #ddd;text-align:right">$${i.cost.toLocaleString()}</td></tr>`).join("");
    printSafeHtml(
      `Quote ${quoteNo}`,
      `<div style="font-family:sans-serif;padding:40px;color:#111">
      <h1 style="color:#059669;margin:0">PROJECT QUOTE</h1><p>#${escapeHtml(quoteNo)} • Valid for ${escapeHtml(String(validDays))} days</p>
      <p><strong>From:</strong> ${escapeHtml(vendor)} &nbsp;|&nbsp; <strong>Prepared For:</strong> ${escapeHtml(client)}</p>
      <table style="width:100%;border-collapse:collapse;margin-top:20px">${rows}</table>
      <h2 style="text-align:right">Estimated Total: $${total.toLocaleString()}</h2><p style="color:#555;font-size:13px">${escapeHtml(notes)}</p>
    </div>`
    );
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">From<input value={vendor} onChange={(e) => setVendor(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Client<input value={client} onChange={(e) => setClient(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Quote #<input value={quoteNo} onChange={(e) => setQuoteNo(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Valid (Days)<input type="number" value={validDays} onChange={(e) => setValidDays(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Line Items (Scope, Amount)<textarea value={lines} onChange={(e) => setLines(e.target.value)} className="h-28 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-xs text-zinc-900 dark:text-zinc-100" /></label>
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Terms / Notes<input value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      <div className="flex items-center justify-between pt-1">
        <span className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">Total: ${total.toLocaleString()}</span>
        <button onClick={printQuote} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Printer className="h-3.5 w-3.5" /> Print / Save Quote PDF
        </button>
      </div>
    </div>
  );
}
