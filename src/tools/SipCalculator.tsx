"use client";
import { useState } from "react";

export default function SipCalculator() {
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(15);

  const i = rate / 100 / 12;
  const n = years * 12;
  const fv = i > 0 ? monthly * ((Math.pow(1 + i, n) - 1) / i) * (1 + i) : monthly * n;
  const invested = monthly * n;
  const returns = fv - invested;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Monthly SIP<input type="number" min={0} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Expected Return (%/yr)<input type="number" step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Duration (Years)<input type="number" min={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Invested Amount</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{invested.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Est. Wealth Gain</p><p className="mt-1 font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300">{returns.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Total Value</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{fv.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p></div>
      </div>
    </div>
  );
}
