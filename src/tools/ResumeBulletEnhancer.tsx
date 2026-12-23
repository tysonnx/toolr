"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

const VERBS = ["Led", "Engineered", "Reduced", "Accelerated", "Launched", "Automated", "Designed", "Scaled", "Optimized", "Increased", "Built", "Streamlined"];

export default function ResumeBulletEnhancer() {
  const [verb, setVerb] = useState("Reduced");
  const [accomplished, setAccomplished] = useState("checkout page latency");
  const [metric, setMetric] = useState("48% (from 3.4s to 1.7s)");
  const [action, setAction] = useState("lazy-loading heavy bundles and caching API responses");
  const [copied, setCopied] = useState(false);

  const bullet = `• ${verb} ${accomplished} by ${metric}, by ${action}.`;

  const copy = async () => {
    await navigator.clipboard.writeText(bullet);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="flex flex-wrap gap-1.5">
        {VERBS.map((v) => (
          <button key={v} onClick={() => setVerb(v)} className={`rounded-lg px-2.5 py-1 text-xs ${verb === v ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}>
            {v}
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Action Verb<input value={verb} onChange={(e) => setVerb(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Accomplished [X]<input value={accomplished} onChange={(e) => setAccomplished(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Measured by [Y]<input value={metric} onChange={(e) => setMetric(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">By doing [Z]<input value={action} onChange={(e) => setAction(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-500/40 bg-white dark:bg-zinc-950 p-4">
        <p className="text-sm text-emerald-700 dark:text-emerald-300">{bullet}</p>
        <button onClick={copy} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy
        </button>
      </div>
    </div>
  );
}
