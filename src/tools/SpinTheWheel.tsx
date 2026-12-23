"use client";
import { useState } from "react";

export default function SpinTheWheel() {
  const [raw, setRaw] = useState("Pizza\nTacos\nSushi\nRamen\nBurgers\nPasta");
  const [winner, setWinner] = useState<string | null>(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);

  const items = raw.split("\n").map((s) => s.trim()).filter(Boolean);
  const colors = ["#10b981", "#27272a", "#059669", "#3f3f46", "#34d399", "#18181b"];

  const spin = () => {
    if (items.length === 0 || spinning) return;
    setSpinning(true);
    const idx = Math.floor(Math.random() * items.length);
    const slice = 360 / items.length;
    const target = rotation + 1440 + (360 - idx * slice - slice / 2);
    setRotation(target);
    setTimeout(() => {
      setWinner(items[idx]);
      setSpinning(false);
    }, 1800);
  };

  const gradient = items.length
    ? items.map((_, i) => `${colors[i % colors.length]} ${(i / items.length) * 100}% ${((i + 1) / items.length) * 100}%`).join(", ")
    : "#27272a 0% 100%";

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3">
        <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Options (one per line)
          <textarea value={raw} onChange={(e) => setRaw(e.target.value)} className="h-56 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100" />
        </label>
        <button onClick={spin} disabled={spinning} className="w-full rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-50">
          {spinning ? "Spinning..." : "Spin the Wheel"}
        </button>
      </div>
      <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
        <div className="relative">
          <div className="mx-auto mb-1 h-0 w-0 border-x-8 border-t-[14px] border-x-transparent border-t-emerald-400" />
          <div
            className="h-56 w-56 rounded-full border-4 border-zinc-300 dark:border-zinc-700 transition-transform duration-[1800ms] ease-out"
            style={{ background: `conic-gradient(${gradient})`, transform: `rotate(${rotation}deg)` }}
          />
        </div>
        {winner && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-2 text-center">
            <p className="text-[10px] uppercase text-emerald-700 dark:text-emerald-300">Winner</p>
            <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{winner}</p>
          </div>
        )}
      </div>
    </div>
  );
}
