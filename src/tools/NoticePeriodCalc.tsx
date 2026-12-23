"use client";
import { useState } from "react";

export default function NoticePeriodCalc() {
  const [resignDate, setResignDate] = useState("2026-12-23");
  const [amount, setAmount] = useState(30);
  const [unit, setUnit] = useState<"days" | "weeks" | "months">("days");

  const start = new Date(`${resignDate}T12:00:00`);
  const end = new Date(start);
  if (unit === "days") end.setDate(end.getDate() + amount);
  else if (unit === "weeks") end.setDate(end.getDate() + amount * 7);
  else end.setMonth(end.getMonth() + amount);

  const label = Number.isNaN(end.getTime())
    ? "Invalid date"
    : end.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
  const daysTotal = Math.round((end.getTime() - start.getTime()) / 86400000);

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Resignation Date
          <input type="date" value={resignDate} onChange={(e) => setResignDate(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Notice Duration
          <input type="number" min={0} value={amount} onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Unit
          <select value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <option value="days">Calendar Days</option>
            <option value="weeks">Weeks</option>
            <option value="months">Months</option>
          </select>
        </label>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-xs text-zinc-500">Last Working Day ({Number.isNaN(daysTotal) ? 0 : daysTotal} calendar days)</p>
        <p className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-100">{label}</p>
      </div>
    </div>
  );
}
