"use client";
import { useState } from "react";

export default function CagrCalculator() {
  const [start, setStart] = useState(10000);
  const [end, setEnd] = useState(24500);
  const [years, setYears] = useState(5);

  const cagr = start > 0 && end > 0 && years > 0 ? (Math.pow(end / start, 1 / years) - 1) * 100 : 0;
  const totalPct = start > 0 ? ((end - start) / start) * 100 : 0;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Beginning Value<input type="number" value={start} onChange={(e) => setStart(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Ending Value<input type="number" value={end} onChange={(e) => setEnd(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Years<input type="number" step={0.5} min={0.1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">CAGR (Annualized)</p><p className="mt-1 font-mono text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{cagr.toFixed(2)}%</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Total Growth</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{totalPct.toFixed(2)}%</p></div>
      </div>
    </div>
  );
}
