"use client";
import { useState } from "react";

export default function SalaryHourlyConverter() {
  const [annual, setAnnual] = useState(80000);
  const [hoursPerWeek, setHoursPerWeek] = useState(40);
  const [weeksPerYear, setWeeksPerYear] = useState(52);

  const totalHours = Math.max(1, hoursPerWeek * weeksPerYear);
  const hourly = annual / totalHours;
  const daily = hourly * (hoursPerWeek / 5);
  const weekly = annual / Math.max(1, weeksPerYear);
  const monthly = annual / 12;

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Annual Salary<input type="number" min={0} value={annual} onChange={(e) => setAnnual(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Hours / Week<input type="number" min={1} max={100} value={hoursPerWeek} onChange={(e) => setHoursPerWeek(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Weeks / Year<input type="number" min={1} max={52} value={weeksPerYear} onChange={(e) => setWeeksPerYear(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Hourly Rate", hourly],
          ["Daily Rate", daily],
          ["Weekly Pay", weekly],
          ["Monthly Pay", monthly],
        ].map(([label, val]) => (
          <div key={label as string} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <p className="text-[11px] text-zinc-500">{label as string}</p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">{(val as number).toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
