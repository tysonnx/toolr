"use client";
import { useState } from "react";

export default function CompoundInterestCalc() {
  const [principal, setPrincipal] = useState(10000);
  const [monthly, setMonthly] = useState(250);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);
  const [freq, setFreq] = useState(12);

  const r = rate / 100 / freq;
  const n = years * freq;
  const fvPrincipal = principal * Math.pow(1 + r, n);
  const pmtPerPeriod = (monthly * 12) / freq;
  const fvContrib = r > 0 ? pmtPerPeriod * ((Math.pow(1 + r, n) - 1) / r) : pmtPerPeriod * n;
  const total = fvPrincipal + fvContrib;
  const invested = principal + monthly * 12 * years;
  const gain = total - invested;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Initial Amount<input type="number" min={0} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Monthly Add<input type="number" min={0} value={monthly} onChange={(e) => setMonthly(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Annual Rate (%)<input type="number" step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Years<input type="number" min={1} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Compound<select value={freq} onChange={(e) => setFreq(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value={1}>Yearly</option><option value={4}>Quarterly</option><option value={12}>Monthly</option></select></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Total Invested</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{invested.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Interest Earned</p><p className="mt-1 font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300">{gain.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Future Value</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{total.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p></div>
      </div>
    </div>
  );
}
