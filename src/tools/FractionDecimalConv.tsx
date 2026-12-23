"use client";
import { useState } from "react";

function gcd(a: number, b: number): number { return b === 0 ? Math.abs(a) : gcd(b, a % b); }

export default function FractionDecimalConv() {
  const [num, setNum] = useState(18);
  const [den, setDen] = useState(24);
  const d = den !== 0 ? gcd(num, den) : 1;
  const dec = den !== 0 ? num / den : 0;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Numerator<input type="number" value={num} onChange={(e) => setNum(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Denominator<input type="number" value={den} onChange={(e) => setDen(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Simplified</p><p className="mt-1 font-mono text-2xl font-semibold">{den ? `${num / d} / ${den / d}` : "—"}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Decimal</p><p className="mt-1 font-mono text-2xl font-semibold">{dec.toFixed(6)}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Percentage</p><p className="mt-1 font-mono text-2xl font-semibold">{(dec * 100).toFixed(2)}%</p></div>
      </div>
    </div>
  );
}
