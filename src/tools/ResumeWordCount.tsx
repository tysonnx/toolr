"use client";
import { useMemo, useState } from "react";

export default function ResumeWordCount() {
  const [text, setText] = useState("");

  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const bullets = text.split("\n").filter((l) => /^\s*[-•*]/.test(l)).length;
    const numbers = (text.match(/\d+%?|\$\d+/g) || []).length;
    const pages = words / 475;
    const fit =
      words === 0 ? "Paste resume text" : words < 300 ? "Too brief (< 1 page)" : words <= 650 ? "Ideal 1-page density" : words <= 1150 ? "Ideal 2-page density" : "Long (consider trimming)";
    return { words, bullets, numbers, pages, fit };
  }, [text]);

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your full resume text to check page fit, bullet count, and quantified impact..."
        className="h-64 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100"
      />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Word Count</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.words}</p><p className="text-[10px] text-zinc-600 dark:text-zinc-400">{stats.fit}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Est. Pages</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{stats.pages.toFixed(1)}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Bullet Points</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{stats.bullets}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Quantified Metrics</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">{stats.numbers}</p></div>
      </div>
    </div>
  );
}
