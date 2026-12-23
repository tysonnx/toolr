"use client";
import { useState } from "react";

function getIsoWeek(d: Date): number {
  const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = date.getUTCDay() || 7;
  date.setUTCDate(date.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
  return Math.ceil((((date.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

export default function WeekNumberCalc() {
  const [dateStr, setDateStr] = useState("2026-12-23");
  const d = new Date(`${dateStr}T12:00:00`);
  const valid = !Number.isNaN(d.getTime());
  const start = new Date(d.getFullYear(), 0, 0);
  const dayOfYear = valid ? Math.floor((d.getTime() - start.getTime()) / 86400000) : 0;
  const quarter = valid ? Math.floor(d.getMonth() / 3) + 1 : 0;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <input type="date" value={dateStr} onChange={(e) => setDateStr(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      {valid && (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">ISO Week</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">W{getIsoWeek(d)}</p></div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Day of Year</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{dayOfYear}</p></div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Quarter</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">Q{quarter}</p></div>
        </div>
      )}
    </div>
  );
}
