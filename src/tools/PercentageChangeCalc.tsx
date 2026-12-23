"use client";
import { useState } from "react";

export default function PercentageChangeCalc() {
  const [fromVal, setFromVal] = useState(120);
  const [toVal, setToVal] = useState(165);

  const diff = toVal - fromVal;
  const pct = fromVal !== 0 ? (diff / Math.abs(fromVal)) * 100 : 0;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Initial Value (From)<input type="number" value={fromVal} onChange={(e) => setFromVal(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Final Value (To)<input type="number" value={toVal} onChange={(e) => setToVal(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
          <p className="text-[11px] text-emerald-700 dark:text-emerald-300">Percentage Change</p>
          <p className={`mt-1 font-mono text-3xl font-bold ${pct >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
            {pct >= 0 ? "+" : ""}{pct.toFixed(2)}%
          </p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
          <p className="text-[11px] text-zinc-500">Absolute Difference</p>
          <p className="mt-1 font-mono text-3xl font-bold text-zinc-900 dark:text-zinc-100">{diff >= 0 ? "+" : ""}{diff.toLocaleString()}</p>
        </div>
      </div>
    </div>
  );
}
