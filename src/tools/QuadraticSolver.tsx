"use client";
import { useState } from "react";

export default function QuadraticSolver() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(6);

  const disc = b * b - 4 * a * c;
  let roots = "a cannot be 0";
  if (a !== 0) {
    if (disc > 0) roots = `x₁ = ${((-b + Math.sqrt(disc)) / (2 * a)).toFixed(4)},  x₂ = ${((-b - Math.sqrt(disc)) / (2 * a)).toFixed(4)}`;
    else if (disc === 0) roots = `x = ${(-b / (2 * a)).toFixed(4)}`;
    else {
      const re = (-b / (2 * a)).toFixed(4);
      const im = (Math.sqrt(-disc) / Math.abs(2 * a)).toFixed(4);
      roots = `x = ${re} ± ${im}i`;
    }
  }

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">a (x²)<input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">b (x)<input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">c<input type="number" value={c} onChange={(e) => setC(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-xs text-zinc-500">Discriminant Δ = {disc}</p>
        <p className="mt-1 font-mono text-lg font-semibold text-zinc-900 dark:text-zinc-100">{roots}</p>
      </div>
    </div>
  );
}
