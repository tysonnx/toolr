"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function ResumeRedactor() {
  const [name, setName] = useState("Alex Rivera");
  const [text, setText] = useState("Alex Rivera\nalex.rivera@example.com | +1 (555) 234-5678\nlinkedin.com/in/alexrivera | github.com/alexrivera\n\nSenior Engineer | Acme | 2022–Present\nB.S. CS | UC Davis | 2018");
  const [stripYears, setStripYears] = useState(true);
  const [copied, setCopied] = useState(false);

  const redacted = useMemo(() => {
    let out = text
      .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, "[EMAIL REDACTED]")
      .replace(/(\+?\d[\d\s\-()]{7,}\d)/g, "[PHONE REDACTED]")
      .replace(/(https?:\/\/)?(www\.)?(linkedin|github)\.com\/[^\s|]+/gi, "[PROFILE REDACTED]");
    if (name.trim()) {
      out = out.replace(new RegExp(name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), "[CANDIDATE]");
    }
    if (stripYears) out = out.replace(/\b(19|20)\d{2}\b/g, "[YEAR]");
    return out;
  }, [text, name, stripYears]);

  const copy = async () => {
    await navigator.clipboard.writeText(redacted);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-xs text-zinc-700 dark:text-zinc-300">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Candidate name to mask" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={stripYears} onChange={(e) => setStripYears(e.target.checked)} className="accent-emerald-500" /> Mask years</label>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Anonymized</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={redacted} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
