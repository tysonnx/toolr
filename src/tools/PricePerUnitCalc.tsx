"use client";
import { useState } from "react";

export default function PricePerUnitCalc() {
  const [priceA, setPriceA] = useState(5.49);
  const [qtyA, setQtyA] = useState(500);
  const [priceB, setPriceB] = useState(9.99);
  const [qtyB, setQtyB] = useState(1000);

  const unitA = qtyA > 0 ? priceA / qtyA : 0;
  const unitB = qtyB > 0 ? priceB / qtyB : 0;
  const better = unitA === unitB ? "Same value" : unitA < unitB ? "Option A is cheaper" : "Option B is cheaper";

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Option A</p>
          <input type="number" step={0.01} value={priceA} onChange={(e) => setPriceA(Number(e.target.value))} placeholder="Price" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-900" />
          <input type="number" value={qtyA} onChange={(e) => setQtyA(Number(e.target.value))} placeholder="Units (g/ml/count)" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-900" />
          <p className="font-mono text-sm text-zinc-600 dark:text-zinc-400">{(unitA * 100).toFixed(3)} per 100 units</p>
        </div>
        <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Option B</p>
          <input type="number" step={0.01} value={priceB} onChange={(e) => setPriceB(Number(e.target.value))} placeholder="Price" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-900" />
          <input type="number" value={qtyB} onChange={(e) => setQtyB(Number(e.target.value))} placeholder="Units (g/ml/count)" className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-900" />
          <p className="font-mono text-sm text-zinc-600 dark:text-zinc-400">{(unitB * 100).toFixed(3)} per 100 units</p>
        </div>
      </div>
      <p className="text-center text-sm font-semibold text-emerald-600 dark:text-emerald-400">{better}</p>
    </div>
  );
}
