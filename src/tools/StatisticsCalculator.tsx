"use client";
import { useMemo, useState } from "react";

export default function StatisticsCalculator() {
  const [raw, setRaw] = useState("12, 18, 22, 22, 29, 34, 41");

  const stats = useMemo(() => {
    const nums = (raw.match(/-?\d+(?:\.\d+)?/g) || []).map(Number).sort((a, b) => a - b);
    if (!nums.length) return null;
    const n = nums.length;
    const sum = nums.reduce((s, x) => s + x, 0);
    const mean = sum / n;
    const median = n % 2 === 1 ? nums[(n - 1) / 2] : (nums[n / 2 - 1] + nums[n / 2]) / 2;
    const variance = nums.reduce((s, x) => s + Math.pow(x - mean, 2), 0) / n;
    const stdDev = Math.sqrt(variance);
    return { n, sum, mean, median, min: nums[0], max: nums[n - 1], stdDev, variance };
  }, [raw]);

  return (
    <div className="space-y-4">
      <textarea value={raw} onChange={(e) => setRaw(e.target.value)} className="h-24 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-sm dark:border-zinc-800 dark:bg-zinc-950" />
      {stats && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ["Count (n)", stats.n],
            ["Mean", stats.mean.toFixed(3)],
            ["Median", stats.median.toFixed(3)],
            ["Std Dev (σ)", stats.stdDev.toFixed(3)],
            ["Variance", stats.variance.toFixed(3)],
            ["Sum", stats.sum.toFixed(2)],
            ["Min", stats.min],
            ["Max", stats.max],
          ].map(([k, v]) => (
            <div key={k as string} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <p className="text-xs text-zinc-500">{k as string}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-zinc-900 dark:text-zinc-100">{v}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
