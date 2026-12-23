"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function MarkdownTableGenerator() {
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(3);
  const [align, setAlign] = useState<"left" | "center" | "right">("left");
  const [copied, setCopied] = useState(false);

  const sepCell = align === "center" ? ":---:" : align === "right" ? "---:" : "---";
  const header = `| ${Array.from({ length: cols }, (_, c) => `Header ${c + 1}`).join(" | ")} |`;
  const sep = `| ${Array.from({ length: cols }, () => sepCell).join(" | ")} |`;
  const body = Array.from({ length: rows }, (_, r) => `| ${Array.from({ length: cols }, (_, c) => `Cell ${r + 1}.${c + 1}`).join(" | ")} |`).join("\n");
  const md = `${header}\n${sep}\n${body}`;

  const copy = async () => {
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-xs text-zinc-700 dark:text-zinc-300">
        <label className="flex items-center gap-2">Rows<input type="number" min={1} max={20} value={rows} onChange={(e) => setRows(Math.max(1, Number(e.target.value)))} className="w-16 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-1 text-zinc-900 dark:text-zinc-100" /></label>
        <label className="flex items-center gap-2">Columns<input type="number" min={1} max={10} value={cols} onChange={(e) => setCols(Math.max(1, Number(e.target.value)))} className="w-16 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-1 text-zinc-900 dark:text-zinc-100" /></label>
        <select value={align} onChange={(e) => setAlign(e.target.value as typeof align)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1 text-zinc-900 dark:text-zinc-100">
          <option value="left">Align Left</option>
          <option value="center">Align Center</option>
          <option value="right">Align Right</option>
        </select>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Markdown</button>
      </div>
      <textarea readOnly value={md} className="h-64 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
    </div>
  );
}
