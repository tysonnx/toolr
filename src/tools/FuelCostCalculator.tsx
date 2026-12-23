"use client";
import { useState } from "react";

export default function FuelCostCalculator() {
  const [distance, setDistance] = useState(400);
  const [kmPerLiter, setKmPerLiter] = useState(14);
  const [pricePerLiter, setPricePerLiter] = useState(1.6);
  const [passengers, setPassengers] = useState(2);

  const liters = kmPerLiter > 0 ? distance / kmPerLiter : 0;
  const cost = liters * pricePerLiter;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Distance (km)<input type="number" value={distance} onChange={(e) => setDistance(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Efficiency (km/L)<input type="number" step={0.5} value={kmPerLiter} onChange={(e) => setKmPerLiter(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Fuel Price / L<input type="number" step={0.05} value={pricePerLiter} onChange={(e) => setPricePerLiter(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Split People<input type="number" min={1} value={passengers} onChange={(e) => setPassengers(Math.max(1, Number(e.target.value)))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Fuel Needed</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{liters.toFixed(1)} L</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Total Fuel Cost</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{cost.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Per Person</p><p className="mt-1 font-mono text-xl font-semibold text-emerald-600 dark:text-emerald-400">{(cost / passengers).toFixed(2)}</p></div>
      </div>
    </div>
  );
}
