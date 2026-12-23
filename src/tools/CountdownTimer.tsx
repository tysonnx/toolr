"use client";
import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

export default function CountdownTimer() {
  const [minutes, setMinutes] = useState(5);
  const [seconds, setSeconds] = useState(0);
  const [remaining, setRemaining] = useState(300);
  const [running, setRunning] = useState(false);

  const chime = () => {
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    gain.gain.value = 0.25;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          chime();
          return 0;
        }
        return r - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const applyPreset = (m: number, s = 0) => {
    setRunning(false);
    setMinutes(m);
    setSeconds(s);
    setRemaining(m * 60 + s);
  };

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center">
      <p className={`font-mono text-6xl font-bold ${remaining === 0 ? "text-amber-600 dark:text-amber-400" : "text-emerald-600 dark:text-emerald-400"}`}>{mm}:{ss}</p>
      <div className="flex flex-wrap justify-center gap-2">
        {[1, 5, 10, 15, 30].map((m) => (
          <button key={m} onClick={() => applyPreset(m)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1 text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/50">{m}m</button>
        ))}
      </div>
      <div className="flex justify-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
        <label className="flex items-center gap-1.5">Min<input type="number" min={0} value={minutes} onChange={(e) => { const v = Math.max(0, Number(e.target.value)); setMinutes(v); setRemaining(v * 60 + seconds); }} className="w-16 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-1 text-zinc-900 dark:text-zinc-100" /></label>
        <label className="flex items-center gap-1.5">Sec<input type="number" min={0} max={59} value={seconds} onChange={(e) => { const v = Math.max(0, Math.min(59, Number(e.target.value))); setSeconds(v); setRemaining(minutes * 60 + v); }} className="w-16 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-1 text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex justify-center gap-2">
        <button onClick={() => remaining > 0 && setRunning((r) => !r)} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white dark:text-zinc-950">
          {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />} {running ? "Pause" : "Start"}
        </button>
        <button onClick={() => applyPreset(minutes, seconds)} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2 text-xs text-zinc-800 dark:text-zinc-200">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>
    </div>
  );
}
