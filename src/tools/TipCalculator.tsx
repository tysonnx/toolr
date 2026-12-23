"use client";
import { useState } from "react";

export default function TipCalculator() {
  const [bill, setBill] = useState(85);
  const [tipPct, setTipPct] = useState(18);
  const [split, setSplit] = useState(2);

  const tip = bill * (tipPct / 100);
  const total = bill + tip;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Bill Amount ($)<input type="number" min={0} value={bill} onChange={(e) => setBill(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Split Between<input type="number" min={1} value={split} onChange={(e) => setSplit(Math.max(1, Number(e.target.value)))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex flex-wrap gap-2">
        {[10, 12, 15, 18, 20, 25].map((p) => (
          <button key={p} onClick={() => setTipPct(p)} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${tipPct === p ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}>
            {p}%
          </button>
        ))}
        <input type="number" min={0} value={tipPct} onChange={(e) => setTipPct(Number(e.target.value))} className="w-20 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Total Tip</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">${tip.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Total with Tip</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">${total.toFixed(2)}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Per Person</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">${(total / split).toFixed(2)}</p></div>
      </div>
    </div>
  );
}
