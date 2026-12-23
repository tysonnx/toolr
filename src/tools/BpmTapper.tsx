"use client";
import { useState } from "react";
import { RotateCcw } from "lucide-react";

export default function BpmTapper() {
  const [taps, setTaps] = useState<number[]>([]);

  const tap = () => {
    const now = performance.now();
    setTaps((prev) => {
      if (prev.length > 0 && now - prev[prev.length - 1] > 2500) return [now];
      return [...prev.slice(-15), now];
    });
  };

  let bpm = 0;
  if (taps.length >= 2) {
    const span = taps[taps.length - 1] - taps[0];
    bpm = Math.round(((taps.length - 1) / span) * 60000);
  }

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8 text-center">
      <p className="font-mono text-6xl font-bold text-emerald-600 dark:text-emerald-400">{bpm || "--"}</p>
      <p className="text-xs text-zinc-600 dark:text-zinc-400">{bpm ? `Average across ${taps.length} taps` : "Tap repeatedly to measure BPM"}</p>
      <div className="flex justify-center gap-3 pt-2">
        <button
          onClick={tap}
          className="rounded-2xl bg-emerald-600 dark:bg-emerald-500 px-12 py-6 text-lg font-bold text-white dark:text-zinc-950 transition active:scale-95 hover:bg-emerald-500 dark:hover:bg-emerald-400"
        >
          TAP
        </button>
      </div>
      <button onClick={() => setTaps([])} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
        <RotateCcw className="h-3.5 w-3.5" /> Reset
      </button>
    </div>
  );
}
