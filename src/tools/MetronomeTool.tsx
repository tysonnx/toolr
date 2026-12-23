"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";

export default function MetronomeTool() {
  const [bpm, setBpm] = useState(120);
  const [beatsPerBar, setBeatsPerBar] = useState(4);
  const [running, setRunning] = useState(false);
  const [beat, setBeat] = useState(0);
  const ctxRef = useRef<AudioContext | null>(null);
  const beatRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    const playClick = (accent: boolean) => {
      const ctx = ctxRef.current || new AudioContext();
      ctxRef.current = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = accent ? 1000 : 720;
      gain.gain.value = 0.25;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    };

    const tick = () => {
      const current = beatRef.current % beatsPerBar;
      setBeat(current);
      playClick(current === 0);
      beatRef.current = current + 1;
    };
    tick();
    const id = window.setInterval(tick, (60 / bpm) * 1000);
    return () => window.clearInterval(id);
  }, [running, bpm, beatsPerBar]);

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center">
      <p className="font-mono text-5xl font-bold text-emerald-600 dark:text-emerald-400">{bpm} <span className="text-base text-zinc-600 dark:text-zinc-400">BPM</span></p>
      <div className="flex justify-center gap-3">
        {Array.from({ length: beatsPerBar }).map((_, i) => (
          <span
            key={i}
            className={`h-5 w-5 rounded-full border transition ${running && beat === i ? (i === 0 ? "border-emerald-300 bg-emerald-400 scale-125" : "border-zinc-200 bg-zinc-200 scale-110") : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950"}`}
          />
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Tempo ({bpm} BPM)
          <input type="range" min={40} max={240} value={bpm} onChange={(e) => setBpm(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Beats per Bar
          <select value={beatsPerBar} onChange={(e) => setBeatsPerBar(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
            <option value={2}>2/4</option>
            <option value={3}>3/4</option>
            <option value={4}>4/4</option>
            <option value={6}>6/8</option>
          </select>
        </label>
      </div>
      <button
        onClick={() => {
          beatRef.current = 0;
          setRunning((r) => !r);
        }}
        className={`inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-xs font-semibold ${running ? "bg-red-500 text-white hover:bg-red-400" : "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"}`}
      >
        {running ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        {running ? "Stop Metronome" : "Start Metronome"}
      </button>
    </div>
  );
}
