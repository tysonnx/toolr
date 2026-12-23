"use client";
import { useState } from "react";

export default function VatGstCalculator() {
  const [amount, setAmount] = useState(1000);
  const [rate, setRate] = useState(18);
  const [mode, setMode] = useState<"add" | "remove">("add");

  const net = mode === "add" ? amount : amount / (1 + rate / 100);
  const tax = mode === "add" ? amount * (rate / 100) : amount - net;
  const gross = mode === "add" ? amount + tax : amount;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setMode("add")} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${mode === "add" ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}>Add VAT/GST (Exclusive)</button>
        <button onClick={() => setMode("remove")} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${mode === "remove" ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}>Remove VAT/GST (Inclusive)</button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Amount<input type="number" min={0} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Tax Rate (%)<input type="number" min={0} step={0.1} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex flex-wrap gap-2">
        {[5, 10, 12, 15, 18, 20, 28].map((p) => (
          <button key={p} onClick={() => setRate(p)} className="rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1 text-[11px] text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/50">{p}%</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Net Amount</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{net.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">VAT / GST ({rate}%)</p><p className="mt-1 font-mono text-xl font-bold text-emerald-700 dark:text-emerald-300">{tax.toFixed(2)}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Gross Total</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{gross.toFixed(2)}</p></div>
      </div>
    </div>
  );
}
