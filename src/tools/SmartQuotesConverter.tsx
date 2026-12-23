"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function SmartQuotesConverter() {
  const [text, setText] = useState(`"Draft notes" for 'tomorrow' -- review pending...`);
  const [mode, setMode] = useState<"curly" | "straight">("curly");
  const [copied, setCopied] = useState(false);

  const output =
    mode === "curly"
      ? text
          .replace(/--/g, "—")
          .replace(/\.\.\./g, "…")
          .replace(/(^|[\s(\[{—])"/g, "$1\u201c")
          .replace(/"/g, "\u201d")
          .replace(/(^|[\s(\[{—])'/g, "$1\u2018")
          .replace(/'/g, "\u2019")
      : text
          .replace(/[\u201c\u201d]/g, '"')
          .replace(/[\u2018\u2019]/g, "'")
          .replace(/—/g, "--")
          .replace(/…/g, "...");

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setMode("curly")} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${mode === "curly" ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>Smart Curly Quotes</button>
        <button onClick={() => setMode("straight")} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${mode === "straight" ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>Straight ASCII Quotes</button>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-56 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={output} className="h-56 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
