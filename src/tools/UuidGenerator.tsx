"use client";
import { useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";

function makeIds(count: number): string[] {
  return Array.from({ length: count }, () => crypto.randomUUID());
}

export default function UuidGenerator() {
  const [count, setCount] = useState(5);
  const [ids, setIds] = useState<string[]>(() =>
    typeof window !== "undefined" ? makeIds(5) : []
  );
  const [copied, setCopied] = useState(false);

  const regenerate = (n = count) => setIds(makeIds(n));

  const copyAll = async () => {
    await navigator.clipboard.writeText(ids.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          Count:
          <input
            type="number"
            min={1}
            max={50}
            value={count}
            onChange={(e) => {
              const n = Math.min(50, Math.max(1, Number(e.target.value) || 1));
              setCount(n);
              regenerate(n);
            }}
            className="w-20 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
          />
        </label>

        <button
          onClick={() => regenerate()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Generate
        </button>

        <button
          onClick={copyAll}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied All" : "Copy All"}
        </button>
      </div>

      <div className="space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs">
        {ids.map((id) => (
          <div
            key={id}
            className="flex items-center justify-between rounded-lg border border-zinc-900 bg-zinc-50 dark:bg-zinc-900/40 px-3 py-2 text-emerald-700 dark:text-emerald-300"
          >
            <span>{id}</span>
            <button
              onClick={() => navigator.clipboard.writeText(id)}
              className="text-[11px] font-sans text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
            >
              Copy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}