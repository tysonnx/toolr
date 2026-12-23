"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CssFlexboxPlayground() {
  const [dir, setDir] = useState<"row" | "column" | "row-reverse">("row");
  const [justify, setJustify] = useState("center");
  const [align, setAlign] = useState("center");
  const [gap, setGap] = useState(12);
  const [copied, setCopied] = useState(false);

  const css = `display: flex;\nflex-direction: ${dir};\njustify-content: ${justify};\nalign-items: ${align};\ngap: ${gap}px;`;

  const copy = async () => {
    await navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Direction<select value={dir} onChange={(e) => setDir(e.target.value as typeof dir)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100"><option value="row">row</option><option value="column">column</option><option value="row-reverse">row-reverse</option></select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Justify<select value={justify} onChange={(e) => setJustify(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">{["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"].map((v) => <option key={v} value={v}>{v}</option>)}</select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Align<select value={align} onChange={(e) => setAlign(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">{["stretch", "flex-start", "center", "flex-end"].map((v) => <option key={v} value={v}>{v}</option>)}</select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Gap ({gap}px)<input type="range" min={0} max={40} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="mt-2 w-full accent-emerald-500" /></label>
      </div>
      <div className="flex min-h-56 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4" style={{ flexDirection: dir, justifyContent: justify, alignItems: align, gap: `${gap}px` }}>
        {[1, 2, 3].map((n) => (
          <div key={n} className={`flex items-center justify-center rounded-xl border border-emerald-500/50 bg-emerald-500/15 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300 ${n === 2 ? "px-8 py-6" : "px-5 py-3"}`}>
            {n}
          </div>
        ))}
      </div>
      <div className="flex items-start justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
        <pre className="font-mono text-xs text-emerald-700 dark:text-emerald-300">{css}</pre>
        <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
