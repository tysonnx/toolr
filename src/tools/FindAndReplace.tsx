"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function FindAndReplace() {
  const [text, setText] = useState("Hello world! Welcome to the world of Toolr.");
  const [find, setFind] = useState("world");
  const [replace, setReplace] = useState("browser");
  const [useRegex, setUseRegex] = useState(false);
  const [ignoreCase, setIgnoreCase] = useState(true);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (!find) return { out: text, count: 0, error: null };
    try {
      const flags = `g${ignoreCase ? "i" : ""}`;
      const re = useRegex ? new RegExp(find, flags) : new RegExp(find.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), flags);
      const matches = text.match(re);
      return { out: text.replace(re, replace), count: matches ? matches.length : 0, error: null };
    } catch (e) {
      return { out: text, count: 0, error: (e as Error).message };
    }
  }, [text, find, replace, useRegex, ignoreCase]);

  const copy = async () => {
    await navigator.clipboard.writeText(result.out);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Find<input value={find} onChange={(e) => setFind(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Replace With<input value={replace} onChange={(e) => setReplace(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-700 dark:text-zinc-300 sm:col-span-2">
          <label className="flex items-center gap-1.5"><input type="checkbox" checked={useRegex} onChange={(e) => setUseRegex(e.target.checked)} className="accent-emerald-500" /> Use Regex</label>
          <label className="flex items-center gap-1.5"><input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} className="accent-emerald-500" /> Case Insensitive</label>
          <span className="text-emerald-600 dark:text-emerald-400">{result.count} replacement(s)</span>
          <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Result</button>
        </div>
      </div>
      {result.error && <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">Invalid regex: {result.error}</div>}
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-60 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={result.out} className="h-60 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
