"use client";
import { useState } from "react";

export default function SleepCycleCalc() {
  const [wakeTime, setWakeTime] = useState("07:00");
  const [hh, mm] = wakeTime.split(":").map(Number);
  const wakeMin = (hh || 0) * 60 + (mm || 0);

  const fmt = (m: number) => {
    const norm = ((m % 1440) + 1440) % 1440;
    const h = Math.floor(norm / 60);
    const min = norm % 60;
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 || 12;
    return `${h12}:${String(min).padStart(2, "0")} ${ampm}`;
  };

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
        Desired Wake-Up Time
        <input type="time" value={wakeTime} onChange={(e) => setWakeTime(e.target.value)} className="block rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      </label>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[6, 5, 4, 3].map((cycles) => (
          <div key={cycles} className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950">
            <p className="text-[11px] text-zinc-500">{cycles} cycles ({cycles * 1.5} hrs)</p>
            <p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{fmt(wakeMin - cycles * 90 - 15)}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-zinc-500">Assumes ~15 minutes to fall asleep and 90-minute average sleep cycles.</p>
    </div>
  );
}
