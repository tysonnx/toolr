"use client";
import { useState } from "react";

function factorize(n: number): number[] {
  let x = Math.min(Math.max(2, Math.floor(Math.abs(n))), 1e9);
  const factors: number[] = [];
  for (let d = 2; d * d <= x; d++) {
    while (x % d === 0) {
      factors.push(d);
      x /= d;
    }
  }
  if (x > 1) factors.push(x);
  return factors;
}

export default function BaseConvertBulk() {
  const [n, setN] = useState(360);
  const factors = factorize(n);
  const isPrime = n >= 2 && factors.length === 1;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <input type="number" min={2} max={1000000000} value={n} onChange={(e) => setN(Number(e.target.value))} className="w-48 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Primality</p><p className="mt-1 text-lg font-semibold">{isPrime ? "Prime number" : "Composite number"}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Prime Factorization</p><p className="mt-1 font-mono text-sm font-semibold">{factors.join(" × ")}</p></div>
      </div>
    </div>
  );
}
