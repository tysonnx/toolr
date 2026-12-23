"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function HashtagExtractor() {
  const [text, setText] = useState("Shipping #Toolr today! Built with #NextJS #TypeScript and #TailwindCSS. #Toolr");
  const [copied, setCopied] = useState(false);

  const tags = useMemo(() => {
    const matches = text.match(/#[a-zA-Z0-9_]+/g) || [];
    return Array.from(new Set(matches));
  }, [text]);

  const copy = async () => {
    await navigator.clipboard.writeText(tags.join(" "));
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-36 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100" />
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-600 dark:text-zinc-400">{tags.length} unique hashtag(s)</span>
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy All</button>
      </div>
      <div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        {tags.length === 0 ? <span className="text-xs text-zinc-500">No hashtags found.</span> : tags.map((t) => (
          <span key={t} className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">{t}</span>
        ))}
      </div>
    </div>
  );
}
