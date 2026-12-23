"use client";
import { useState } from "react";

export default function DaysBetweenDates() {
  const [start, setStart] = useState("2026-01-01");
  const [end, setEnd] = useState("2026-12-31");

  const d1 = new Date(`${start}T00:00:00`);
  const d2 = new Date(`${end}T00:00:00`);
  const diffDays = Math.round(Math.abs(d2.getTime() - d1.getTime()) / 86400000);
  const weeks = (diffDays / 7).toFixed(1);

  let business = 0;
  const min = d1 < d2 ? new Date(d1) : new Date(d2);
  const max = d1 < d2 ? d2 : d1;
  while (min <= max) {
    const day = min.getDay();
    if (day !== 0 && day !== 6) business++;
    min.setDate(min.getDate() + 1);
  }

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Start Date<input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">End Date<input type="date" value={end} onChange={(e) => setEnd(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Calendar Days</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{diffDays.toLocaleString()}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Business Days</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{business.toLocaleString()}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Weeks</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">{weeks}</p></div>
      </div>
    </div>
  );
}
