"use client";
import { useState } from "react";

export default function PxToRemConverter() {
  const [px, setPx] = useState(16);
  const [base, setBase] = useState(16);

  const rem = base > 0 ? px / base : 0;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Pixels (px)<input type="number" value={px} onChange={(e) => setPx(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Root Font Size (px)<input type="number" min={1} value={base} onChange={(e) => setBase(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">rem / em</p><p className="mt-1 font-mono text-2xl font-semibold">{Number(rem.toFixed(4))}rem</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Points (pt)</p><p className="mt-1 font-mono text-2xl font-semibold">{Number((px * 0.75).toFixed(2))}pt</p></div>
      </div>
    </div>
  );
}
