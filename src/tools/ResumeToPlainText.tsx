"use client";
import { useMemo, useState } from "react";
import { Copy, Check, Download } from "lucide-react";

export default function ResumeToPlainText() {
  const [input, setInput] = useState("• Led “frontend” rewrite — 45% faster loads…\n★ Shipped v2.0 with zero downtime\n▸ Mentored 4 engineers");
  const [copied, setCopied] = useState(false);

  const clean = useMemo(() => {
    return input
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/\u2026/g, "...")
      .replace(/^[\s]*[•●▪▸★►◆✓✔]\s*/gm, "- ")
      .replace(/[^\x09\x0A\x0D\x20-\x7E]/g, "")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }, [input]);

  const download = () => {
    const url = URL.createObjectURL(new Blob([clean], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume-ats-plain.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(clean);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end gap-2">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy Plain ASCII</button>
        <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download .txt</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={clean} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
