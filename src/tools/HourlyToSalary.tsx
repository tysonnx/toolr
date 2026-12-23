"use client";
import { useState } from "react";

export default function HourlyToSalary() {
  const [hourly, setHourly] = useState(45);
  const [hoursWk, setHoursWk] = useState(40);
  const [weeksYr, setWeeksYr] = useState(52);

  const annual = hourly * hoursWk * weeksYr;
  const rows: [string, number][] = [
    ["Daily (8h)", hourly * (hoursWk / 5)],
    ["Weekly", hourly * hoursWk],
    ["Monthly", annual / 12],
    ["Annual", annual],
  ];

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Hourly Rate<input type="number" min={0} value={hourly} onChange={(e) => setHourly(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Hours / Week<input type="number" min={1} value={hoursWk} onChange={(e) => setHoursWk(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Weeks / Year<input type="number" min={1} max={52} value={weeksYr} onChange={(e) => setWeeksYr(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {rows.map(([k, v]) => (
          <div key={k} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-xs text-zinc-500">{k}</p>
            <p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{v.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
