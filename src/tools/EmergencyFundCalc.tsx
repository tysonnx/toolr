"use client";
import { useState } from "react";

export default function EmergencyFundCalc() {
  const [monthly, setMonthly] = useState(3200);
  const [saved, setSaved] = useState(8000);

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Monthly Essential Expenses<input type="number" value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Current Emergency Savings<input type="number" value={saved} onChange={(e) => setSaved(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[3, 6, 9, 12].map((m) => {
          const target = monthly * m;
          const gap = Math.max(0, target - saved);
          return (
            <div key={m} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-xs text-zinc-500">{m} Months</p>
              <p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{target.toLocaleString()}</p>
              <p className={`text-[11px] ${gap === 0 ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-500"}`}>
                {gap === 0 ? "Fully funded" : `Short by ${gap.toLocaleString()}`}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
