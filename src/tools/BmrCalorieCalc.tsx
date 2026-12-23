"use client";
import { useState } from "react";

export default function BmrCalorieCalc() {
  const [sex, setSex] = useState<"m" | "f">("m");
  const [age, setAge] = useState(28);
  const [weight, setWeight] = useState(72);
  const [height, setHeight] = useState(176);
  const [activity, setActivity] = useState(1.55);

  const bmr = 10 * weight + 6.25 * height - 5 * age + (sex === "m" ? 5 : -161);
  const tdee = bmr * activity;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Sex<select value={sex} onChange={(e) => setSex(e.target.value as "m" | "f")} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value="m">Male</option><option value="f">Female</option></select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Age<input type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Weight (kg)<input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Height (cm)<input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Activity<select value={activity} onChange={(e) => setActivity(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value={1.2}>Sedentary</option><option value={1.375}>Light (1–3d/wk)</option><option value={1.55}>Moderate (3–5d/wk)</option><option value={1.725}>Active (6–7d/wk)</option><option value={1.9}>Very Active</option></select></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">BMR (Resting)</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{Math.round(bmr)} kcal</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Maintenance (TDEE)</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{Math.round(tdee)} kcal</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Mild Cut / Bulk</p><p className="mt-1 font-mono text-base font-bold text-emerald-700 dark:text-emerald-300">{Math.round(tdee - 400)} / {Math.round(tdee + 400)} kcal</p></div>
      </div>
    </div>
  );
}
