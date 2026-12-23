"use client";
import { useState } from "react";

export default function StripeFeeCalculator() {
  const [amount, setAmount] = useState(100);
  const [pct, setPct] = useState(2.9);
  const [fixed, setFixed] = useState(0.3);

  const fee = amount * (pct / 100) + fixed;
  const net = Math.max(0, amount - fee);
  const chargeToKeep = (amount + fixed) / Math.max(0.01, 1 - pct / 100);

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Amount<input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Fee (%)<input type="number" step={0.1} value={pct} onChange={(e) => setPct(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Fixed Fee<input type="number" step={0.01} value={fixed} onChange={(e) => setFixed(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Processor Fee</p><p className="mt-1 font-mono text-xl font-semibold text-red-600 dark:text-red-400">{fee.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">You Receive</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{net.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Charge to Net {amount}</p><p className="mt-1 font-mono text-xl font-semibold text-emerald-600 dark:text-emerald-400">{chargeToKeep.toFixed(2)}</p></div>
      </div>
    </div>
  );
}
