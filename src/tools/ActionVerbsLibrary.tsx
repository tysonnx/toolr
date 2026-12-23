"use client";
import { useState } from "react";
import { Check } from "lucide-react";

const GROUPS: Record<string, string[]> = {
  Leadership: ["Led", "Directed", "Spearheaded", "Mentored", "Coached", "Orchestrated", "Championed", "Delegated", "Mobilized"],
  Engineering: ["Architected", "Engineered", "Deployed", "Refactored", "Automated", "Scaled", "Migrated", "Debugged", "Shipped"],
  Impact: ["Accelerated", "Reduced", "Eliminated", "Boosted", "Doubled", "Saved", "Generated", "Slashed", "Expanded"],
  Analytics: ["Analyzed", "Modeled", "Forecasted", "Quantified", "Audited", "Benchmarked", "Diagnosed", "Evaluated"],
  Design: ["Designed", "Prototyped", "Crafted", "Streamlined", "Standardized", "Modernized", "Redesigned", "Simplified"],
  Growth: ["Launched", "Converted", "Acquired", "Negotiated", "Closed", "Positioned", "Partnered", "Pioneered"],
};

export default function ActionVerbsLibrary() {
  const [cat, setCat] = useState("All");
  const [copied, setCopied] = useState<string | null>(null);

  const verbs = cat === "All" ? Object.values(GROUPS).flat() : GROUPS[cat];

  const copy = async (v: string) => {
    await navigator.clipboard.writeText(v);
    setCopied(v);
    setTimeout(() => setCopied(null), 1000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {["All", ...Object.keys(GROUPS)].map((k) => (
          <button key={k} onClick={() => setCat(k)} className={`rounded-lg px-3 py-1.5 text-xs ${cat === k ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
            {k}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
        {verbs.map((v) => (
          <button key={v} onClick={() => copy(v)} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:border-emerald-500/50 hover:text-emerald-700 dark:text-emerald-300">
            {v} {copied === v && <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />}
          </button>
        ))}
      </div>
    </div>
  );
}
