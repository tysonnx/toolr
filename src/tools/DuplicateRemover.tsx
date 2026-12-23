"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function DuplicateRemover() {
  const [input, setInput] = useState("apple\nbanana\napple\norange\nbanana\nmango");
  const [sort, setSort] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const raw = input.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const unique = Array.from(new Set(raw));
    if (sort) unique.sort((a, b) => a.localeCompare(b));
    return {
      output: unique.join("\n"),
      removed: raw.length - unique.length,
      kept: unique.length,
    };
  }, [input, sort]);

  const copy = async () => {
    await navigator.clipboard.writeText(result.output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
        <label className="flex cursor-pointer items-center gap-1.5">
          <input
            type="checkbox"
            checked={sort}
            onChange={(e) => setSort(e.target.checked)}
            className="accent-emerald-500"
          />
          Sort A–Z
        </label>
        <span className="text-emerald-600 dark:text-emerald-400">
          {result.kept} unique • {result.removed} removed
        </span>
        <button
          onClick={copy}
          className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="h-56 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
        />
        <textarea
          value={result.output}
          readOnly
          className="h-56 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300 outline-none"
        />
      </div>
    </div>
  );
}