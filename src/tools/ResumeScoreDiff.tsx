"use client";
import { useMemo, useState } from "react";

function analyze(text: string) {
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const bullets = text.split("\n").filter((l) => /^\s*[-•*]/.test(l)).length;
  const metrics = (text.match(/\d+%|\$\d+|\d+x|\d+\+/gi) || []).length;
  const tokens = new Set((text.toLowerCase().match(/[a-z0-9+#.-]{3,}/g) || []));
  return { words, bullets, metrics, tokens };
}

export default function ResumeScoreDiff() {
  const [a, setA] = useState("Version A\n- Worked on backend APIs and improved performance.\n- Helped launch billing portal.");
  const [b, setB] = useState("Version B\n- Reduced backend API p95 latency by 42% using Redis caching.\n- Shipped billing portal serving 12,000+ SMB accounts.");

  const sa = useMemo(() => analyze(a), [a]);
  const sb = useMemo(() => analyze(b), [b]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Draft A
          <textarea value={a} onChange={(e) => setA(e.target.value)} className="h-52 w-full rounded-xl border border-zinc-200 bg-white p-3 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Draft B
          <textarea value={b} onChange={(e) => setB(e.target.value)} className="h-52 w-full rounded-xl border border-zinc-200 bg-white p-3 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        </label>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          ["Words", sa.words, sb.words],
          ["Bullets", sa.bullets, sb.bullets],
          ["Quantified Metrics", sa.metrics, sb.metrics],
        ].map(([label, va, vb]) => {
          const delta = Number(vb) - Number(va);
          return (
            <div key={label as string} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
              <p className="text-xs text-zinc-500">{label as string}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                {va} → {vb}
              </p>
              <p className={`font-mono text-xs ${delta >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                {delta >= 0 ? `+${delta}` : delta}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
