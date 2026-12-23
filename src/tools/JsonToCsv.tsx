"use client";
import { useMemo, useState } from "react";
import { Download, Copy, Check } from "lucide-react";

const SAMPLE = `[
  { "name": "Toolr", "category": "Suite", "price": 0 },
  { "name": "Canvas API", "category": "Image", "price": 0 },
  { "name": "Web Crypto", "category": "Security", "price": 0 }
]`;

function escapeCsv(v: unknown): string {
  const s = v === null || v === undefined ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export default function JsonToCsv() {
  const [input, setInput] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const { csv, error } = useMemo(() => {
    try {
      const parsed = JSON.parse(input);
      const rows = Array.isArray(parsed) ? parsed : [parsed];
      const headers = Array.from(
        rows.reduce<Set<string>>((set, r) => {
          if (r && typeof r === "object") Object.keys(r).forEach((k) => set.add(k));
          return set;
        }, new Set())
      );
      const lines = [
        headers.map(escapeCsv).join(","),
        ...rows.map((r) => headers.map((h) => escapeCsv((r as Record<string, unknown>)?.[h])).join(",")),
      ];
      return { csv: lines.join("\n"), error: null };
    } catch (e) {
      return { csv: "", error: (e as Error).message };
    }
  }, [input]);

  const download = () => {
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(csv);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      {error && <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">{error}</div>}
      <div className="flex justify-end gap-2">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy CSV</button>
        <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download .csv</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} className="h-72 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={csv} className="h-72 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
