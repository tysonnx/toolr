"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function KeyframeSnippetGen() {
  const [cols, setCols] = useState(3);
  const [rows, setRows] = useState(2);
  const [gap, setGap] = useState(12);
  const [copied, setCopied] = useState(false);

  const css = `display: grid;\ngrid-template-columns: repeat(${cols}, minmax(0, 1fr));\ngrid-template-rows: repeat(${rows}, minmax(0, 1fr));\ngap: ${gap}px;`;

  const copy = async () => {
    await navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs sm:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-900/50">
        <label className="text-zinc-600 dark:text-zinc-400">Columns ({cols})<input type="range" min={1} max={6} value={cols} onChange={(e) => setCols(Number(e.target.value))} className="w-full" /></label>
        <label className="text-zinc-600 dark:text-zinc-400">Rows ({rows})<input type="range" min={1} max={4} value={rows} onChange={(e) => setRows(Number(e.target.value))} className="w-full" /></label>
        <label className="text-zinc-600 dark:text-zinc-400">Gap ({gap}px)<input type="range" min={0} max={32} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-full" /></label>
      </div>
      <div className="grid rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${rows}, 64px)`, gap: `${gap}px` }}>
        {Array.from({ length: cols * rows }, (_, i) => (
          <div key={i} className="flex items-center justify-center rounded-lg border border-zinc-200 bg-zinc-100 font-mono text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">{i + 1}</div>
        ))}
      </div>
      <div className="flex items-start justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <pre className="font-mono text-xs">{css}</pre>
        <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
