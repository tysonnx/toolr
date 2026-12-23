"use client";
import { useState } from "react";

export default function PercentageCalculator() {
  const [pct, setPct] = useState(15);
  const [ofVal, setOfVal] = useState(240);
  const [part, setPart] = useState(45);
  const [whole, setWhole] = useState(180);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
        <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">What is X% of Y?</p>
        <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <input type="number" value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-24 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" />
          <span>% of</span>
          <input type="number" value={ofVal} onChange={(e) => setOfVal(Number(e.target.value))} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" />
        </div>
        <p className="font-mono text-3xl font-bold text-emerald-600 dark:text-emerald-400">{((pct / 100) * ofVal).toLocaleString(undefined, { maximumFractionDigits: 4 })}</p>
      </div>
      <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
        <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">X is what % of Y?</p>
        <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          <input type="number" value={part} onChange={(e) => setPart(Number(e.target.value))} className="w-24 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" />
          <span>is what % of</span>
          <input type="number" value={whole} onChange={(e) => setWhole(Number(e.target.value))} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" />
        </div>
        <p className="font-mono text-3xl font-bold text-emerald-600 dark:text-emerald-400">{whole !== 0 ? ((part / whole) * 100).toFixed(2) : "0"}%</p>
      </div>
    </div>
  );
}
