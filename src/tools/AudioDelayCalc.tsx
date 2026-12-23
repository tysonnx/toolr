"use client";
import { useState } from "react";

const DIVISIONS: [string, number][] = [
  ["1/1 Whole", 4],
  ["1/2 Half", 2],
  ["1/4 Quarter", 1],
  ["1/8 Eighth", 0.5],
  ["1/16 Sixteenth", 0.25],
  ["1/4 Dotted", 1.5],
  ["1/8 Dotted", 0.75],
  ["1/4 Triplet", 2 / 3],
  ["1/8 Triplet", 1 / 3],
];

export default function AudioDelayCalc() {
  const [bpm, setBpm] = useState(120);
  const beatMs = bpm > 0 ? 60000 / bpm : 0;

  return (
    <div className="space-y-4">
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
        Tempo (BPM)
        <input type="number" min={20} max={300} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-36 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" />
      </label>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {DIVISIONS.map(([label, mult]) => (
          <div key={label} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
            <p className="text-xs text-zinc-500">{label}</p>
            <p className="mt-1 font-mono text-lg font-semibold text-zinc-900 dark:text-zinc-100">{(beatMs * mult).toFixed(1)} ms</p>
          </div>
        ))}
      </div>
    </div>
  );
}
