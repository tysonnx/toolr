"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function RandomNumberGenerator() {
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [count, setCount] = useState(5);
  const [unique, setUnique] = useState(true);
  const [results, setResults] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const lo = Math.min(min, max);
    const hi = Math.max(min, max);
    const range = hi - lo + 1;
    const out: number[] = [];
    const seen = new Set<number>();
    const target = unique ? Math.min(count, range) : count;
    while (out.length < target) {
      const r = lo + (crypto.getRandomValues(new Uint32Array(1))[0] % range);
      if (unique && seen.has(r)) continue;
      seen.add(r);
      out.push(r);
    }
    setResults(out);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(results.join(", "));
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Min<input type="number" value={min} onChange={(e) => setMin(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Max<input type="number" value={max} onChange={(e) => setMax(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Count<input type="number" min={1} max={100} value={count} onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value))))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="flex items-center gap-2 self-end pb-2 text-xs text-zinc-700 dark:text-zinc-300"><input type="checkbox" checked={unique} onChange={(e) => setUnique(e.target.checked)} className="accent-emerald-500" /> Unique only</label>
      </div>
      <div className="flex gap-2">
        <button onClick={generate} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">Generate</button>
        {results.length > 0 && (
          <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
        )}
      </div>
      {results.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {results.map((n, i) => (
            <span key={i} className="rounded-xl border border-emerald-500/30 bg-white dark:bg-zinc-950 px-4 py-2 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">{n}</span>
          ))}
        </div>
      )}
    </div>
  );
}
