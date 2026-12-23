"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CssGradientGenerator() {
  const [type, setType] = useState<"linear" | "radial">("linear");
  const [angle, setAngle] = useState(135);
  const [c1, setC1] = useState("#10b981");
  const [c2, setC2] = useState("#09090b");
  const [copied, setCopied] = useState(false);

  const css = type === "linear" ? `linear-gradient(${angle}deg, ${c1}, ${c2})` : `radial-gradient(circle, ${c1}, ${c2})`;
  const full = `background: ${css};`;

  const copy = async () => {
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="h-56 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800" style={{ background: css }} />
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-4">
        <select value={type} onChange={(e) => setType(e.target.value as "linear" | "radial")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100"><option value="linear">Linear</option><option value="radial">Radial</option></select>
        <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">Angle ({angle}°)<input type="range" min={0} max={360} value={angle} disabled={type === "radial"} onChange={(e) => setAngle(Number(e.target.value))} className="flex-1 accent-emerald-500" /></label>
        <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">Start<input type="color" value={c1} onChange={(e) => setC1(e.target.value)} className="h-7 w-12 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" /></label>
        <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">End<input type="color" value={c2} onChange={(e) => setC2(e.target.value)} className="h-7 w-12 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" /></label>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3">
        <code className="font-mono text-xs text-emerald-700 dark:text-emerald-300">{full}</code>
        <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
