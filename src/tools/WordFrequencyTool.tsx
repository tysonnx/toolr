"use client";
import { useMemo, useState } from "react";

export default function WordFrequencyTool() {
  const [text, setText] = useState("clean code writes clean software and clean software ships faster");

  const rows = useMemo(() => {
    const counts = new Map<string, number>();
    const words = text.toLowerCase().match(/[a-z0-9']+/g) || [];
    for (const w of words) counts.set(w, (counts.get(w) || 0) + 1);
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]).slice(0, 30);
  }, [text]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-36 w-full rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {rows.map(([word, count]) => (
          <div key={word} className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900/50">
            <span className="truncate font-medium text-zinc-800 dark:text-zinc-200">{word}</span>
            <span className="ml-2 font-mono text-zinc-500">{count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
