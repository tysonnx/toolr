"use client";
import { useState } from "react";

const SIZES: [string, number, number][] = [
  ["4×6 in", 4, 6],
  ["5×7 in", 5, 7],
  ["8×10 in", 8, 10],
  ["11×14 in", 11, 14],
  ["A4 (8.3×11.7 in)", 8.27, 11.69],
  ["Poster 18×24 in", 18, 24],
];

export default function AspectPrintRatio() {
  const [pxW, setPxW] = useState(3000);
  const [pxH, setPxH] = useState(4000);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Image Width (px)<input type="number" value={pxW} onChange={(e) => setPxW(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Image Height (px)<input type="number" value={pxH} onChange={(e) => setPxH(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {SIZES.map(([label, w, h]) => {
          const dpi = Math.min(pxW / w, pxH / h);
          const quality = dpi >= 300 ? "Sharp (300+ DPI)" : dpi >= 150 ? "Good (150+ DPI)" : "Low res";
          return (
            <div key={label} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{label}</p>
              <p className="mt-1 font-mono text-sm text-zinc-600 dark:text-zinc-400">{Math.round(dpi)} DPI</p>
              <p className={`text-[11px] ${dpi >= 300 ? "text-emerald-600 dark:text-emerald-400" : dpi >= 150 ? "text-amber-600 dark:text-amber-400" : "text-red-600 dark:text-red-400"}`}>{quality}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
