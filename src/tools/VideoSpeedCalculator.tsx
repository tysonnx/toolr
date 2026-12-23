"use client";
import { useState } from "react";

export default function VideoSpeedCalculator() {
  const [hours, setHours] = useState(1);
  const [minutes, setMinutes] = useState(30);
  const [speed, setSpeed] = useState(1.5);

  const totalMin = Math.max(0, hours * 60 + minutes);
  const newMin = speed > 0 ? totalMin / speed : 0;
  const saved = totalMin - newMin;

  const fmt = (m: number) => {
    const h = Math.floor(m / 60);
    const rem = Math.round(m % 60);
    return h > 0 ? `${h}h ${rem}m` : `${rem}m`;
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Hours<input type="number" min={0} value={hours} onChange={(e) => setHours(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Minutes<input type="number" min={0} max={59} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Speed ({speed}x)<input type="range" min={0.5} max={4} step={0.25} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="mt-3 w-full accent-emerald-500" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Original</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{fmt(totalMin)}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">At {speed}x Speed</p><p className="mt-1 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">{fmt(newMin)}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Time Saved</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{saved >= 0 ? fmt(saved) : `-${fmt(-saved)}`}</p></div>
      </div>
    </div>
  );
}
