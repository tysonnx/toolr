"use client";
import { useState } from "react";

export default function SaasMrrCalculator() {
  const [customers, setCustomers] = useState(120);
  const [arpu, setArpu] = useState(49);
  const [churnPct, setChurnPct] = useState(3.5);
  const [marginPct, setMarginPct] = useState(80);
  const [cac, setCac] = useState(320);

  const mrr = customers * arpu;
  const arr = mrr * 12;
  const ltv = churnPct > 0 ? (arpu * (marginPct / 100)) / (churnPct / 100) : 0;
  const payback = arpu * (marginPct / 100) > 0 ? cac / (arpu * (marginPct / 100)) : 0;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Customers<input type="number" value={customers} onChange={(e) => setCustomers(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">ARPU ($/mo)<input type="number" value={arpu} onChange={(e) => setArpu(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Monthly Churn %<input type="number" step={0.1} value={churnPct} onChange={(e) => setChurnPct(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Gross Margin %<input type="number" value={marginPct} onChange={(e) => setMarginPct(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">CAC ($)<input type="number" value={cac} onChange={(e) => setCac(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">MRR</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">${mrr.toLocaleString()}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">ARR</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">${arr.toLocaleString()}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">LTV : CAC</p><p className="mt-1 font-mono text-xl font-semibold text-emerald-600 dark:text-emerald-400">{cac > 0 ? (ltv / cac).toFixed(2) : "0"}×</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">CAC Payback</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{payback.toFixed(1)} mo</p></div>
      </div>
    </div>
  );
}
