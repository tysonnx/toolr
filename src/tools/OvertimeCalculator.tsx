"use client";
import { useState } from "react";

export default function OvertimeCalculator() {
  const [rate, setRate] = useState(32);
  const [regHrs, setRegHrs] = useState(40);
  const [otHrs, setOtHrs] = useState(6);
  const [mult, setMult] = useState(1.5);

  const regularPay = rate * regHrs;
  const otPay = rate * mult * otHrs;
  const total = regularPay + otPay;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Base Rate / hr<input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Regular Hours<input type="number" value={regHrs} onChange={(e) => setRegHrs(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Overtime Hours<input type="number" value={otHrs} onChange={(e) => setOtHrs(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Multiplier<select value={mult} onChange={(e) => setMult(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"><option value={1.5}>1.5× (Time & half)</option><option value={2}>2.0× (Double time)</option></select></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Regular Pay</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{regularPay.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Overtime Pay</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{otPay.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Total Gross Pay</p><p className="mt-1 font-mono text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{total.toFixed(2)}</p></div>
      </div>
    </div>
  );
}
