"use client";
import { useMemo, useState } from "react";

export default function TextDiffSummary() {
  const [a, setA] = useState("Line one\nLine two\nLine three");
  const [b, setB] = useState("Line one\nLine TWO\nLine three\nLine four");

  const stats = useMemo(() => {
    const la = a.split("\n");
    const lb = b.split("\n");
    const setA = new Set(la);
    const setB = new Set(lb);
    const added = lb.filter((x) => !setA.has(x)).length;
    const removed = la.filter((x) => !setB.has(x)).length;
    const common = lb.filter((x) => setA.has(x)).length;
    const maxLen = Math.max(1, la.length, lb.length);
    const similarity = Math.round((common / maxLen) * 100);
    return { added, removed, common, similarity, charDelta: b.length - a.length };
  }, [a, b]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={a} onChange={(e) => setA(e.target.value)} className="h-48 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea value={b} onChange={(e) => setB(e.target.value)} className="h-48 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Similarity</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.similarity}%</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Added Lines</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">+{stats.added}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Removed Lines</p><p className="mt-1 font-mono text-2xl font-bold text-red-600 dark:text-red-400">-{stats.removed}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Char Delta</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{stats.charDelta >= 0 ? `+${stats.charDelta}` : stats.charDelta}</p></div>
      </div>
    </div>
  );
}
