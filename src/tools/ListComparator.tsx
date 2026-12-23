"use client";
import { useMemo, useState } from "react";

export default function ListComparator() {
  const [a, setA] = useState("apple\nbanana\ncherry\ndate");
  const [b, setB] = useState("banana\ndate\nfig\ngrape");

  const res = useMemo(() => {
    const sa = new Set(a.split("\n").map((s) => s.trim()).filter(Boolean));
    const sb = new Set(b.split("\n").map((s) => s.trim()).filter(Boolean));
    const both = Array.from(sa).filter((x) => sb.has(x));
    const onlyA = Array.from(sa).filter((x) => !sb.has(x));
    const onlyB = Array.from(sb).filter((x) => !sa.has(x));
    const union = Array.from(new Set([...sa, ...sb]));
    return { both, onlyA, onlyB, union };
  }, [a, b]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">List A<textarea value={a} onChange={(e) => setA(e.target.value)} className="h-36 w-full rounded-xl border border-zinc-200 bg-white p-3 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">List B<textarea value={b} onChange={(e) => setB(e.target.value)} className="h-36 w-full rounded-xl border border-zinc-200 bg-white p-3 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          [`In Both (${res.both.length})`, res.both],
          [`Only A (${res.onlyA.length})`, res.onlyA],
          [`Only B (${res.onlyB.length})`, res.onlyB],
          [`Union (${res.union.length})`, res.union],
        ].map(([label, items]) => (
          <div key={label as string} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/50">
            <p className="mb-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">{label as string}</p>
            <textarea readOnly value={(items as string[]).join("\n")} className="h-28 w-full rounded-lg border border-zinc-200 bg-white p-2 font-mono text-[11px] text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
          </div>
        ))}
      </div>
    </div>
  );
}
