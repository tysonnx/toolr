"use client";
import { useState } from "react";

export default function SavingsGoalCalc() {
  const [goal, setGoal] = useState(50000);
  const [current, setCurrent] = useState(5000);
  const [monthly, setMonthly] = useState(800);
  const [rate, setRate] = useState(6);

  const r = rate / 100 / 12;
  let balance = current;
  let months = 0;
  while (balance < goal && months < 1200) {
    balance = balance * (1 + r) + monthly;
    months++;
    if (monthly <= 0 && r <= 0) break;
  }
  const years = (months / 12).toFixed(1);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Target Goal<input type="number" min={0} value={goal} onChange={(e) => setGoal(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Current Savings<input type="number" min={0} value={current} onChange={(e) => setCurrent(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Monthly Saving<input type="number" min={0} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Annual Return (%)<input type="number" step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4">
          <p className="text-[11px] text-emerald-700 dark:text-emerald-300">Time to Reach Goal</p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{months >= 1200 ? "100+ years" : `${months} months (${years} yrs)`}</p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
          <p className="text-[11px] text-zinc-500">Projected Final Balance</p>
          <p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{balance.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
        </div>
      </div>
    </div>
  );
}
