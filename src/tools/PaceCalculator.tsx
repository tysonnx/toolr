"use client";
import { useState } from "react";

export default function PaceCalculator() {
  const [distKm, setDistKm] = useState(10);
  const [minutes, setMinutes] = useState(52);
  const [seconds, setSeconds] = useState(30);

  const totalSec = minutes * 60 + seconds;
  const paceKm = distKm > 0 ? totalSec / distKm : 0;
  const paceMi = distKm > 0 ? totalSec / (distKm * 0.621371) : 0;
  const speedKmh = totalSec > 0 ? distKm / (totalSec / 3600) : 0;
  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Distance (km)<input type="number" step={0.1} value={distKm} onChange={(e) => setDistKm(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Minutes<input type="number" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Seconds<input type="number" max={59} value={seconds} onChange={(e) => setSeconds(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Pace / km</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{fmt(paceKm)} /km</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Pace / mi</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{fmt(paceMi)} /mi</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Avg Speed</p><p className="mt-1 font-mono text-2xl font-semibold text-emerald-600 dark:text-emerald-400">{speedKmh.toFixed(2)} km/h</p></div>
      </div>
    </div>
  );
}
