"use client";
import { useState } from "react";

export default function RuleOf72Calc() {
  const [rate, setRate] = useState(8);
  const approx = rate > 0 ? 72 / rate : 0;
  const exact = rate > 0 ? Math.log(2) / Math.log(1 + rate / 100) : 0;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <label className="block space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
        Annual Return Rate: <strong className="font-mono text-zinc-900 dark:text-zinc-100">{rate}%</strong>
        <input type="range" min={1} max={30} step={0.5} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full accent-zinc-900 dark:accent-zinc-100" />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Rule of 72 Estimate</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{approx.toFixed(1)} years</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Exact Compounding</p><p className="mt-1 font-mono text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{exact.toFixed(2)} years</p></div>
      </div>
    </div>
  );
}
