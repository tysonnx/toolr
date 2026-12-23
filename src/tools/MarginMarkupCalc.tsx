"use client";
import { useState } from "react";

export default function MarginMarkupCalc() {
  const [cost, setCost] = useState(60);
  const [revenue, setRevenue] = useState(100);

  const profit = revenue - cost;
  const margin = revenue > 0 ? (profit / revenue) * 100 : 0;
  const markup = cost > 0 ? (profit / cost) * 100 : 0;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Cost Price<input type="number" min={0} value={cost} onChange={(e) => setCost(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Selling Price / Revenue<input type="number" min={0} value={revenue} onChange={(e) => setRevenue(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Gross Profit</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{profit.toFixed(2)}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Profit Margin</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{margin.toFixed(2)}%</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Markup</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">{markup.toFixed(2)}%</p></div>
      </div>
    </div>
  );
}
