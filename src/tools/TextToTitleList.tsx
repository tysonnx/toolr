"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function TextToTitleList() {
  const [md, setMd] = useState("# Heading\n\nSome **bold** and *italic* text with a [link](https://example.com).\n\n- Item one\n- `inline code`");
  const [copied, setCopied] = useState(false);

  const plain = useMemo(
    () =>
      md
        .replace(/```[\s\S]*?```/g, "")
        .replace(/`([^`]+)`/g, "$1")
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/^#{1,6}\s+/gm, "")
        .replace(/[*_~]{1,3}([^*_~]+)[*_~]{1,3}/g, "$1")
        .replace(/^>\s+/gm, "")
        .trim(),
    [md]
  );

  const copy = async () => {
    await navigator.clipboard.writeText(plain);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Plain Text</button></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={md} onChange={(e) => setMd(e.target.value)} className="h-64 rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <textarea readOnly value={plain} className="h-64 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100" />
      </div>
    </div>
  );
}
