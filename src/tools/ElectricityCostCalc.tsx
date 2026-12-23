"use client";
import { useState } from "react";

export default function ElectricityCostCalc() {
  const [watts, setWatts] = useState(150);
  const [hoursDay, setHoursDay] = useState(8);
  const [rateKwh, setRateKwh] = useState(0.18);

  const kwhDay = (watts * hoursDay) / 1000;
  const kwhMonth = kwhDay * 30;
  const costMonth = kwhMonth * rateKwh;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Power Draw (W)<input type="number" value={watts} onChange={(e) => setWatts(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Hours / Day<input type="number" step={0.5} value={hoursDay} onChange={(e) => setHoursDay(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Cost per kWh<input type="number" step={0.01} value={rateKwh} onChange={(e) => setRateKwh(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Monthly Energy</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{kwhMonth.toFixed(1)} kWh</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Monthly Cost</p><p className="mt-1 font-mono text-xl font-semibold text-emerald-600 dark:text-emerald-400">{costMonth.toFixed(2)}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Annual Cost</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{(costMonth * 12).toFixed(2)}</p></div>
      </div>
    </div>
  );
}
