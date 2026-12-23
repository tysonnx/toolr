"use client";
import { useState } from "react";

export default function ImageDpiCalc() {
  const [widthPx, setWidthPx] = useState(2400);
  const [heightPx, setHeightPx] = useState(3000);
  const [dpi, setDpi] = useState(300);

  const wIn = dpi > 0 ? widthPx / dpi : 0;
  const hIn = dpi > 0 ? heightPx / dpi : 0;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Width (px)<input type="number" min={1} value={widthPx} onChange={(e) => setWidthPx(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Height (px)<input type="number" min={1} value={heightPx} onChange={(e) => setHeightPx(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">DPI / PPI<input type="number" min={1} value={dpi} onChange={(e) => setDpi(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="flex flex-wrap gap-2">
        {[72, 96, 150, 300, 600].map((d) => (
          <button key={d} onClick={() => setDpi(d)} className={`rounded-lg px-3 py-1 text-xs ${dpi === d ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"}`}>{d} DPI</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Print Size (inches)</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{wIn.toFixed(2)} × {hIn.toFixed(2)} in</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Print Size (cm)</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{(wIn * 2.54).toFixed(1)} × {(hIn * 2.54).toFixed(1)} cm</p></div>
      </div>
    </div>
  );
}
