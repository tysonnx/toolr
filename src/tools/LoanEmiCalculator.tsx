"use client";
import { useState } from "react";

export default function LoanEmiCalculator() {
  const [principal, setPrincipal] = useState(250000);
  const [rate, setRate] = useState(7.5);
  const [years, setYears] = useState(15);

  const n = Math.max(1, years * 12);
  const r = rate / 100 / 12;
  const emi = r > 0 ? (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1) : principal / n;
  const totalPayment = emi * n;
  const totalInterest = totalPayment - principal;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Loan Amount<input type="number" min={0} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Annual Interest (%)<input type="number" step={0.1} min={0} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Tenure (Years)<input type="number" min={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Monthly EMI</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{emi.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Total Interest</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{totalInterest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Total Payment</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{totalPayment.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800 flex">
        <div className="bg-emerald-600 dark:bg-emerald-500" style={{ width: `${totalPayment > 0 ? (principal / totalPayment) * 100 : 100}%` }} />
        <div className="bg-zinc-500" style={{ width: `${totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0}%` }} />
      </div>
      <p className="text-[11px] text-zinc-500">Emerald: Principal ({totalPayment > 0 ? ((principal / totalPayment) * 100).toFixed(1) : 0}%) • Zinc: Interest ({totalPayment > 0 ? ((totalInterest / totalPayment) * 100).toFixed(1) : 0}%)</p>
    </div>
  );
}
