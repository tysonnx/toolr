"use client";
import { useState } from "react";

export default function FreelanceRateCalc() {
  const [targetIncome, setTargetIncome] = useState(90000);
  const [expenses, setExpenses] = useState(12000);
  const [taxPct, setTaxPct] = useState(25);
  const [billableHoursWeek, setBillableHoursWeek] = useState(25);
  const [weeksOff, setWeeksOff] = useState(4);

  const grossNeeded = (targetIncome + expenses) / Math.max(0.1, 1 - taxPct / 100);
  const billableHoursYear = Math.max(1, (52 - weeksOff) * billableHoursWeek);
  const hourly = grossNeeded / billableHoursYear;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Net Income Goal<input type="number" value={targetIncome} onChange={(e) => setTargetIncome(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Annual Expenses<input type="number" value={expenses} onChange={(e) => setExpenses(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Tax Reserve (%)<input type="number" value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Billable Hrs/Wk<input type="number" min={1} value={billableHoursWeek} onChange={(e) => setBillableHoursWeek(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Weeks Off/Yr<input type="number" min={0} max={50} value={weeksOff} onChange={(e) => setWeeksOff(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Minimum Hourly Rate</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{hourly.toFixed(2)}/hr</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Day Rate (8h)</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{(hourly * 8).toFixed(0)}/day</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Gross Revenue Needed</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{grossNeeded.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p></div>
      </div>
    </div>
  );
}
