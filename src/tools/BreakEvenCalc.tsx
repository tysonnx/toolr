"use client";
import { useState } from "react";

export default function BreakEvenCalc() {
  const [fixed, setFixed] = useState(15000);
  const [price, setPrice] = useState(50);
  const [variable, setVariable] = useState(20);

  const contribution = price - variable;
  const units = contribution > 0 ? Math.ceil(fixed / contribution) : 0;
  const revenue = units * price;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Fixed Costs<input type="number" min={0} value={fixed} onChange={(e) => setFixed(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Selling Price / Unit<input type="number" min={0} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Variable Cost / Unit<input type="number" min={0} value={variable} onChange={(e) => setVariable(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      {contribution <= 0 ? (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-700 dark:text-red-300">Selling price must exceed variable cost per unit to break even.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Break-Even Units</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{units.toLocaleString()}</p></div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Break-Even Revenue</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{revenue.toLocaleString()}</p></div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Contribution Margin</p><p className="mt-1 font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300">{contribution.toFixed(2)} / unit</p></div>
        </div>
      )}
    </div>
  );
}
