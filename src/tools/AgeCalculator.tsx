"use client";
import { useState } from "react";

export default function AgeCalculator() {
  const [dob, setDob] = useState("1998-05-15");

  const birth = new Date(`${dob}T00:00:00`);
  const now = new Date();
  let years = now.getFullYear() - birth.getFullYear();
  let months = now.getMonth() - birth.getMonth();
  let days = now.getDate() - birth.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.max(0, Math.floor((now.getTime() - birth.getTime()) / 86400000));
  const nextBday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
  if (nextBday < now) nextBday.setFullYear(now.getFullYear() + 1);
  const daysToBday = Math.ceil((nextBday.getTime() - now.getTime()) / 86400000);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
        Date of Birth
        <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="block w-full max-w-xs rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" />
      </label>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Exact Age</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{Math.max(0, years)}y {Math.max(0, months)}m {Math.max(0, days)}d</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Total Days Lived</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{totalDays.toLocaleString()}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Next Birthday In</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">{daysToBday} days</p></div>
      </div>
    </div>
  );
}
