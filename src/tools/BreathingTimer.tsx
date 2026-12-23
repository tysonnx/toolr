"use client";
import { useEffect, useState } from "react";
import { Play, Square } from "lucide-react";

const PHASES: [string, number][] = [
  ["Inhale", 4],
  ["Hold", 4],
  ["Exhale", 4],
  ["Hold", 4],
];

export default function BreathingTimer() {
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const cyclePos = tick % 16;
  const phaseIdx = Math.floor(cyclePos / 4);
  const secLeft = 4 - (cyclePos % 4);
  const phase = PHASES[phaseIdx][0];

  return (
    <div className="space-y-5 rounded-xl border border-zinc-200 bg-zinc-50 p-8 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className={`mx-auto flex h-40 w-40 flex-col items-center justify-center rounded-full border-2 transition-transform duration-1000 ${running && phaseIdx === 0 ? "scale-110 border-emerald-500" : running && phaseIdx === 2 ? "scale-90 border-zinc-400" : "border-zinc-300 dark:border-zinc-700"} bg-white dark:bg-zinc-950`}>
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{running ? phase : "Ready"}</p>
        <p className="font-mono text-3xl font-semibold text-zinc-900 dark:text-zinc-100">{running ? secLeft : 4}</p>
      </div>
      <button onClick={() => { setRunning((r) => !r); if (running) setTick(0); }} className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-5 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">
        {running ? <Square className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        {running ? "Stop" : "Start Box Breathing (4-4-4-4)"}
      </button>
    </div>
  );
}
