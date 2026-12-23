"use client";
import { useState } from "react";
import { Printer } from "lucide-react";
import { printSafeHtml } from "@/lib/safeHtml";

const SAMPLE = `<div style="font-family: sans-serif; padding: 32px; color: #111;">
  <h1 style="margin: 0 0 8px;">Project Brief</h1>
  <p style="color: #555;">Sample printable layout.</p>
  <hr style="margin: 16px 0;" />
  <ul>
    <li>Fast client-side print preview</li>
    <li>Custom inline CSS supported</li>
    <li>Choose "Save as PDF" in the print dialog</li>
  </ul>
</div>`;

export default function HtmlToPdf() {
  const [html, setHtml] = useState(SAMPLE);

  const printToPdf = () => {
    printSafeHtml("Document Export", html);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={printToPdf} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Printer className="h-3.5 w-3.5" /> Print / Save as PDF
        </button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          spellCheck={false}
          className="h-80 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300 outline-none focus:border-emerald-500/60"
        />
        <iframe
          title="HTML preview"
          srcDoc={html}
          sandbox=""
          className="h-80 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white"
        />
      </div>
    </div>
  );
}
