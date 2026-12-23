"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function RegexEscapeTool() {
  const [input, setInput] = useState("price is $19.99 (tax+shipping)? [yes/no]");
  const [copied, setCopied] = useState(false);

  const escaped = input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

  const copy = async () => {
    await navigator.clipboard.writeText(escaped);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Escaped</button></div>
      <textarea value={input} onChange={(e) => setInput(e.target.value)} className="h-28 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
      <textarea readOnly value={escaped} className="h-28 w-full rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/50" />
    </div>
  );
}
