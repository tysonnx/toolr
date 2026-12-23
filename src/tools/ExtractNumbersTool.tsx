"use client";
import { useMemo, useState } from "react";

export default function ExtractNumbersTool() {
  const [text, setText] = useState("Q1: 120.5, Q2: 240, Q3: 185.25, Q4: -15.75");

  const stats = useMemo(() => {
    const nums = (text.match(/-?\d+(?:\.\d+)?/g) || []).map(Number).filter((n) => !Number.isNaN(n));
    const sum = nums.reduce((s, n) => s + n, 0);
    const avg = nums.length ? sum / nums.length : 0;
    const min = nums.length ? Math.min(...nums) : 0;
    const max = nums.length ? Math.max(...nums) : 0;
    return { nums, sum, avg, min, max };
  }, [text]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-32 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"><p className="text-xs text-zinc-500">Sum ({stats.nums.length})</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{stats.sum.toLocaleString(undefined, { maximumFractionDigits: 4 })}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"><p className="text-xs text-zinc-500">Average</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{stats.avg.toLocaleString(undefined, { maximumFractionDigits: 4 })}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"><p className="text-xs text-zinc-500">Min</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{stats.min}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"><p className="text-xs text-zinc-500">Max</p><p className="mt-1 font-mono text-xl font-semibold text-zinc-900 dark:text-zinc-100">{stats.max}</p></div>
      </div>
    </div>
  );
}
