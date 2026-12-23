"use client";
import { useState } from "react";

export default function BmiCalculator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [weightKg, setWeightKg] = useState(70);
  const [heightCm, setHeightCm] = useState(175);
  const [weightLb, setWeightLb] = useState(154);
  const [heightIn, setHeightIn] = useState(69);

  const bmi =
    unit === "metric"
      ? heightCm > 0 ? weightKg / Math.pow(heightCm / 100, 2) : 0
      : heightIn > 0 ? (703 * weightLb) / (heightIn * heightIn) : 0;

  const category =
    bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal weight" : bmi < 30 ? "Overweight" : "Obese";

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="flex gap-2">
        <button onClick={() => setUnit("metric")} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${unit === "metric" ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}>Metric (kg / cm)</button>
        <button onClick={() => setUnit("imperial")} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${unit === "imperial" ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}>Imperial (lb / in)</button>
      </div>
      {unit === "metric" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Weight (kg)<input type="number" value={weightKg} onChange={(e) => setWeightKg(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Height (cm)<input type="number" value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Weight (lb)<input type="number" value={weightLb} onChange={(e) => setWeightLb(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Height (in)<input type="number" value={heightIn} onChange={(e) => setHeightIn(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        </div>
      )}
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
        <p className="font-mono text-4xl font-bold text-emerald-600 dark:text-emerald-400">{bmi.toFixed(1)}</p>
        <p className="mt-1 text-xs font-medium text-zinc-800 dark:text-zinc-200">{category}</p>
      </div>
    </div>
  );
}
