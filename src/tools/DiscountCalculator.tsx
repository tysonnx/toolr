"use client";
import { useState } from "react";

export default function DiscountCalculator() {
  const [price, setPrice] = useState(149.99);
  const [discount, setDiscount] = useState(25);
  const [extraTax, setExtraTax] = useState(0);

  const saved = price * (discount / 100);
  const afterDiscount = price - saved;
  const finalPrice = afterDiscount * (1 + extraTax / 100);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Original Price<input type="number" min={0} step={0.01} value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Discount (%)<input type="number" min={0} max={100} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Sales Tax (%)<input type="number" min={0} value={extraTax} onChange={(e) => setExtraTax(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">You Save</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">{saved.toFixed(2)}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Final Price</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{finalPrice.toFixed(2)}</p></div>
      </div>
    </div>
  );
}
