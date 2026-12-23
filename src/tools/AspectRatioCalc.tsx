"use client";
import { useMemo, useState } from "react";

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}

export default function AspectRatioCalc() {
  const [w, setW] = useState(1920);
  const [h, setH] = useState(1080);

  const info = useMemo(() => {
    const rw = Math.max(1, Math.round(w));
    const rh = Math.max(1, Math.round(h));
    const d = gcd(rw, rh);
    return {
      ratio: `${rw / d}:${rh / d}`,
      decimal: (rw / rh).toFixed(3),
    };
  }, [w, h]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          ["16:9 HD", 1920, 1080],
          ["4:3", 1024, 768],
          ["1:1 Square", 1080, 1080],
          ["9:16 Reel", 1080, 1920],
        ].map(([label, pw, ph]) => (
          <button
            key={String(label)}
            onClick={() => {
              setW(Number(pw));
              setH(Number(ph));
            }}
            className="rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/40"
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Width (px)
          <input
            type="number"
            min="1"
            value={w}
            onChange={(e) => setW(Number(e.target.value) || 1)}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
          />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Height (px)
          <input
            type="number"
            min="1"
            value={h}
            onChange={(e) => setH(Number(e.target.value) || 1)}
            className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 font-mono text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-center">
          <p className="text-[10px] uppercase text-zinc-500">Aspect Ratio</p>
          <p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{info.ratio}</p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-center">
          <p className="text-[10px] uppercase text-zinc-500">Decimal Ratio</p>
          <p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{info.decimal}</p>
        </div>
      </div>
    </div>
  );
}