"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

function parseCsv(csv: string): Record<string, string>[] {
  const lines = csv.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];
  const headers = lines[0].split(",").map((h) => h.trim());
  return lines.slice(1).map((line) => {
    const vals = line.split(",").map((v) => v.trim());
    return headers.reduce<Record<string, string>>((acc, h, i) => {
      acc[h] = vals[i] ?? "";
      return acc;
    }, {});
  });
}

export default function CsvToJson() {
  const [csv, setCsv] = useState("name,role,active\nAlice,Engineer,true\nBob,Designer,false");
  const [json, setJson] = useState("");
  const [copied, setCopied] = useState(false);

  const convert = () => {
    const rows = parseCsv(csv);
    setJson(JSON.stringify(rows, null, 2));
  };

  const copy = async () => {
    if (!json) return;
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <button
          onClick={convert}
          className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
        >
          Convert to JSON
        </button>
        <button
          onClick={copy}
          disabled={!json}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 disabled:opacity-40"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy JSON"}
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <textarea
          value={csv}
          onChange={(e) => setCsv(e.target.value)}
          spellCheck={false}
          className="h-64 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
        />
        <textarea
          value={json}
          readOnly
          placeholder="JSON output..."
          spellCheck={false}
          className="h-64 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300 outline-none"
        />
      </div>
    </div>
  );
}