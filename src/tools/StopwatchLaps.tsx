"use client";
import { useEffect, useState } from "react";
import { Play, Pause, Flag, RotateCcw } from "lucide-react";

function fmt(ms: number) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
}

export default function StopwatchLaps() {
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);

  useEffect(() => {
    if (!running) return;
    const start = Date.now() - elapsed;
    const id = window.setInterval(() => setElapsed(Date.now() - start), 33);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running]);

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center">
      <p className="font-mono text-5xl font-bold text-emerald-600 dark:text-emerald-400">{fmt(elapsed)}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button onClick={() => setRunning((r) => !r)} className={`inline-flex items-center gap-1.5 rounded-lg px-5 py-2 text-xs font-semibold ${running ? "bg-amber-500 text-white dark:text-zinc-950" : "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950"}`}>
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} {running ? "Pause" : "Start"}
        </button>
        <button onClick={() => elapsed > 0 && setLaps((l) => [elapsed, ...l])} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2 text-xs text-zinc-800 dark:text-zinc-200"><Flag className="h-3.5 w-3.5" /> Lap</button>
        <button onClick={() => { setRunning(false); setElapsed(0); setLaps([]); }} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2 text-xs text-zinc-800 dark:text-zinc-200"><RotateCcw className="h-3.5 w-3.5" /> Reset</button>
      </div>
      {laps.length > 0 && (
        <div className="mx-auto max-w-sm space-y-1.5 text-left">
          {laps.map((t, i) => (
            <div key={i} className="flex justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-xs">
              <span className="text-zinc-500">Lap #{laps.length - i}</span>
              <span className="text-emerald-700 dark:text-emerald-300">{fmt(t)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
