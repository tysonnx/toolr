"use client";
import { useState } from "react";

export default function CommissionCalculator() {
  const [sales, setSales] = useState(45000);
  const [rate, setRate] = useState(8);
  const [base, setBase] = useState(3500);

  const comm = sales * (rate / 100);
  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Closed Sales<input type="number" value={sales} onChange={(e) => setSales(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Commission (%)<input type="number" step={0.5} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Base Pay<input type="number" value={base} onChange={(e) => setBase(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Commission Earned</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{comm.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Total Payout</p><p className="mt-1 font-mono text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{(base + comm).toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
      </div>
    </div>
  );
}
