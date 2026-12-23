"use client";
import { useState } from "react";

export default function BillSplitter() {
  const [total, setTotal] = useState(120);
  const [people, setPeople] = useState(4);
  const [tipPct, setTipPct] = useState(10);
  const [currency, setCurrency] = useState("$");

  const tip = total * (tipPct / 100);
  const grand = total + tip;
  const perPerson = people > 0 ? grand / people : 0;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Currency<input value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Bill Total<input type="number" min={0} value={total} onChange={(e) => setTotal(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">People<input type="number" min={1} value={people} onChange={(e) => setPeople(Math.max(1, Number(e.target.value)))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Tip %<input type="number" min={0} value={tipPct} onChange={(e) => setTipPct(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Tip Amount</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{currency}{tip.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Grand Total</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{currency}{grand.toFixed(2)}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Each Person Pays</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{currency}{perPerson.toFixed(2)}</p></div>
      </div>
    </div>
  );
}
