"use client";
import { useState } from "react";

export default function DateAdder() {
  const [baseDate, setBaseDate] = useState("2026-12-23");
  const [op, setOp] = useState<"add" | "sub">("add");
  const [days, setDays] = useState(45);
  const [months, setMonths] = useState(0);
  const [years, setYears] = useState(0);

  const sign = op === "add" ? 1 : -1;
  const result = new Date(`${baseDate}T12:00:00`);
  result.setFullYear(result.getFullYear() + sign * years);
  result.setMonth(result.getMonth() + sign * months);
  result.setDate(result.getDate() + sign * days);

  const formatted = Number.isNaN(result.getTime())
    ? "Invalid date"
    : result.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Start Date<input type="date" value={baseDate} onChange={(e) => setBaseDate(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Operation<select value={op} onChange={(e) => setOp(e.target.value as "add" | "sub")} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value="add">Add (+)</option><option value="sub">Subtract (-)</option></select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Years<input type="number" min={0} value={years} onChange={(e) => setYears(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Months<input type="number" min={0} value={months} onChange={(e) => setMonths(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Days<input type="number" min={0} value={days} onChange={(e) => setDays(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center">
        <p className="text-[11px] uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Result Date</p>
        <p className="mt-1 text-xl font-bold text-zinc-900 dark:text-zinc-100">{formatted}</p>
      </div>
    </div>
  );
}
