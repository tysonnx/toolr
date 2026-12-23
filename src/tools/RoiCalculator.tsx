"use client";
import { useState } from "react";

export default function RoiCalculator() {
  const [invested, setInvested] = useState(10000);
  const [returned, setReturned] = useState(16500);
  const [years, setYears] = useState(3);

  const profit = returned - invested;
  const roi = invested > 0 ? (profit / invested) * 100 : 0;
  const cagr = invested > 0 && returned > 0 && years > 0 ? (Math.pow(returned / invested, 1 / years) - 1) * 100 : 0;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Amount Invested<input type="number" min={0} value={invested} onChange={(e) => setInvested(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Amount Returned<input type="number" min={0} value={returned} onChange={(e) => setReturned(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Duration (Years)<input type="number" min={0.1} step={0.5} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Net Gain / Loss</p><p className={`mt-1 font-mono text-xl font-bold ${profit >= 0 ? "text-emerald-700 dark:text-emerald-300" : "text-red-600 dark:text-red-400"}`}>{profit.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Total ROI</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{roi.toFixed(2)}%</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Annualized (CAGR)</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{cagr.toFixed(2)}%</p></div>
      </div>
    </div>
  );
}
