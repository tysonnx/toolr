"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function PrefixSuffixLines() {
  const [text, setText] = useState("alpha\nbeta\ngamma");
  const [prefix, setPrefix] = useState('"');
  const [suffix, setSuffix] = useState('",');
  const [skipEmpty, setSkipEmpty] = useState(true);
  const [copied, setCopied] = useState(false);

  const output = text
    .split("\n")
    .map((line) => (skipEmpty && !line.trim() ? line : `${prefix}${line}${suffix}`))
    .join("\n");

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-xs text-zinc-700 dark:text-zinc-300">
        <label className="flex items-center gap-2">Prefix<input value={prefix} onChange={(e) => setPrefix(e.target.value)} className="w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 font-mono text-zinc-900 dark:text-zinc-100" /></label>
        <label className="flex items-center gap-2">Suffix<input value={suffix} onChange={(e) => setSuffix(e.target.value)} className="w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 font-mono text-zinc-900 dark:text-zinc-100" /></label>
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={skipEmpty} onChange={(e) => setSkipEmpty(e.target.checked)} className="accent-emerald-500" /> Skip empty lines</label>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={output} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
