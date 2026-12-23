"use client";
import { useMemo, useState } from "react";

interface DiffRow {
  line: number;
  left: string;
  right: string;
  changed: boolean;
}

export default function DiffChecker() {
  const [original, setOriginal] = useState(
    'name = "toolr"\nmode = "local"\ncost = 10'
  );
  const [modified, setModified] = useState(
    'name = "toolr"\nmode = "local-first"\ncost = 0\nprivacy = true'
  );

  const rows = useMemo<DiffRow[]>(() => {
    const a = original.split("\n");
    const b = modified.split("\n");
    const max = Math.max(a.length, b.length);
    return Array.from({ length: max }, (_, i) => {
      const left = a[i] ?? "";
      const right = b[i] ?? "";
      return { line: i + 1, left, right, changed: left !== right };
    });
  }, [original, modified]);

  const changedCount = rows.filter((r) => r.changed).length;

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Original</label>
          <textarea
            value={original}
            onChange={(e) => setOriginal(e.target.value)}
            spellCheck={false}
            className="h-44 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Modified</label>
          <textarea
            value={modified}
            onChange={(e) => setModified(e.target.value)}
            spellCheck={false}
            className="h-44 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
        <span>Comparison</span>
        <span className={changedCount > 0 ? "text-amber-400" : "text-emerald-400"}>
          {changedCount === 0
            ? "No differences"
            : `${changedCount} differing line${changedCount === 1 ? "" : "s"}`}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 font-mono text-xs">
        {rows.map((r) => (
          <div
            key={r.line}
            className={`grid grid-cols-[2.5rem_1fr_1fr] border-b border-zinc-900 last:border-b-0 ${
              r.changed ? "bg-amber-500/5" : ""
            }`}
          >
            <span className="select-none border-r border-zinc-900 px-2 py-1.5 text-right text-zinc-600">
              {r.line}
            </span>
            <span
              className={`truncate border-r border-zinc-900 px-3 py-1.5 ${
                r.changed ? "text-red-700 dark:text-red-300 bg-red-500/10" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              {r.left || " "}
            </span>
            <span
              className={`truncate px-3 py-1.5 ${
                r.changed ? "text-emerald-700 dark:text-emerald-300 bg-emerald-500/10" : "text-zinc-600 dark:text-zinc-400"
              }`}
            >
              {r.right || " "}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}