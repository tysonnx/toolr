"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CssClampGenerator() {
  const [minVw, setMinVw] = useState(375);
  const [maxVw, setMaxVw] = useState(1280);
  const [minPx, setMinPx] = useState(16);
  const [maxPx, setMaxPx] = useState(32);
  const [copied, setCopied] = useState(false);

  const slope = (maxPx - minPx) / Math.max(1, maxVw - minVw);
  const intercept = minPx - slope * minVw;
  const formula = `clamp(${(minPx / 16).toFixed(3)}rem, ${(intercept / 16).toFixed(3)}rem + ${(slope * 100).toFixed(3)}vw, ${(maxPx / 16).toFixed(3)}rem)`;

  const copy = async () => {
    await navigator.clipboard.writeText(`font-size: ${formula};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Min Viewport (px)<input type="number" value={minVw} onChange={(e) => setMinVw(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Max Viewport (px)<input type="number" value={maxVw} onChange={(e) => setMaxVw(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Min Font (px)<input type="number" value={minPx} onChange={(e) => setMinPx(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Max Font (px)<input type="number" value={maxPx} onChange={(e) => setMaxPx(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <code className="font-mono text-xs text-zinc-900 dark:text-zinc-100 break-all">font-size: {formula};</code>
        <button onClick={copy} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <p className="rounded-xl border border-zinc-200 bg-white p-6 text-center font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" style={{ fontSize: formula }}>
        Fluid heading preview
      </p>
    </div>
  );
}
