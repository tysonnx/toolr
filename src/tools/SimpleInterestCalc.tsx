"use client";
import { useState } from "react";

export default function SimpleInterestCalc() {
  const [principal, setPrincipal] = useState(5000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(3);

  const interest = (principal * rate * years) / 100;
  const total = principal + interest;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Principal<input type="number" min={0} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Annual Rate (%)<input type="number" step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Time (Years)<input type="number" step={0.5} min={0} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Simple Interest</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">{interest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Total Maturity Value</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{total.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
      </div>
    </div>
  );
}
