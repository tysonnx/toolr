"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function EmailExtractor() {
  const [text, setText] = useState("Contact team@toolr.dev or support@example.org. Duplicate: team@toolr.dev");
  const [copied, setCopied] = useState(false);

  const emails = useMemo(() => {
    const matches = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g) || [];
    return Array.from(new Set(matches.map((e) => e.toLowerCase())));
  }, [text]);

  const copy = async () => {
    await navigator.clipboard.writeText(emails.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-36 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100" />
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-600 dark:text-zinc-400">{emails.length} unique email(s)</span>
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy List</button>
      </div>
      <textarea readOnly value={emails.join("\n")} className="h-40 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
    </div>
  );
}
