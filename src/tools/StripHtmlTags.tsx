"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function StripHtmlTags() {
  const [html, setHtml] = useState('<div class="card"><h2>Hello <span>World</span></h2><p>Clean plain text!</p></div>');
  const [copied, setCopied] = useState(false);

  const plain = useMemo(() => {
    const cleaned = html
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<\/(p|div|li|h[1-6]|br|tr)>/gi, "\n")
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<[^>]+>/g, "");
    return cleaned.replace(/\n{3,}/g, "\n\n").trim();
  }, [html]);

  const copy = async () => {
    await navigator.clipboard.writeText(plain);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Plain Text</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={html} onChange={(e) => setHtml(e.target.value)} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={plain} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
