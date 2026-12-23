"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

const TYPES = ["feat", "fix", "refactor", "perf", "docs", "test", "chore", "security"] as const;

export default function ConventionalCommitGen() {
  const [type, setType] = useState<string>("feat");
  const [scope, setScope] = useState("auth");
  const [breaking, setBreaking] = useState(false);
  const [summary, setSummary] = useState("enforce strict CSP headers on static export");
  const [copied, setCopied] = useState(false);

  const msg = `${type}${scope.trim() ? `(${scope.trim()})` : ""}${breaking ? "!" : ""}: ${summary.trim()}`;

  const copy = async () => {
    await navigator.clipboard.writeText(msg);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="flex flex-wrap gap-1.5">
        {TYPES.map((t) => (
          <button key={t} onClick={() => setType(t)} className={`rounded-lg px-2.5 py-1 font-mono text-xs ${type === t ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950"}`}>{t}</button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <input value={scope} onChange={(e) => setScope(e.target.value)} placeholder="scope (optional)" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <input value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="short summary" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950" />
      </div>
      <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400"><input type="checkbox" checked={breaking} onChange={(e) => setBreaking(e.target.checked)} /> Breaking change (!)</label>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <code className="font-mono text-sm text-zinc-900 dark:text-zinc-100">{msg}</code>
        <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
