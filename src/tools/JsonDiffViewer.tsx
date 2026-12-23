"use client";
import { useMemo, useState } from "react";

export default function JsonDiffViewer() {
  const [a, setA] = useState('{\n  "name": "toolr",\n  "version": "1.0",\n  "old": true\n}');
  const [b, setB] = useState('{\n  "name": "toolr",\n  "version": "2.0",\n  "theme": "system"\n}');

  const diffs = useMemo(() => {
    try {
      const oa = JSON.parse(a) as Record<string, unknown>;
      const ob = JSON.parse(b) as Record<string, unknown>;
      const keys = Array.from(new Set([...Object.keys(oa), ...Object.keys(ob)])).sort();
      return {
        err: null,
        items: keys
          .map((k) => {
            const hasA = Object.prototype.hasOwnProperty.call(oa, k);
            const hasB = Object.prototype.hasOwnProperty.call(ob, k);
            if (!hasA && hasB) return { k, type: "added", text: `+ ${JSON.stringify(ob[k])}` };
            if (hasA && !hasB) return { k, type: "removed", text: `- ${JSON.stringify(oa[k])}` };
            if (JSON.stringify(oa[k]) !== JSON.stringify(ob[k])) return { k, type: "changed", text: `${JSON.stringify(oa[k])} → ${JSON.stringify(ob[k])}` };
            return null;
          })
          .filter(Boolean) as { k: string; type: string; text: string }[],
      };
    } catch (e) {
      return { err: (e as Error).message, items: [] };
    }
  }, [a, b]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={a} onChange={(e) => setA(e.target.value)} spellCheck={false} className="h-44 rounded-xl border border-zinc-200 bg-white p-3 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <textarea value={b} onChange={(e) => setB(e.target.value)} spellCheck={false} className="h-44 rounded-xl border border-zinc-200 bg-white p-3 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      </div>
      {diffs.err ? (
        <p className="text-xs text-red-600 dark:text-red-400">{diffs.err}</p>
      ) : (
        <div className="space-y-1.5">
          {diffs.items.length === 0 && <p className="text-xs text-zinc-500">No top-level differences.</p>}
          {diffs.items.map((d) => (
            <div key={d.k} className={`flex flex-wrap justify-between gap-2 rounded-lg border px-3 py-2 font-mono text-xs ${d.type === "added" ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : d.type === "removed" ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300" : "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-300"}`}>
              <span className="font-semibold">{d.k}</span>
              <span>{d.text}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
