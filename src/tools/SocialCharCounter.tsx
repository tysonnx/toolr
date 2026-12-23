"use client";
import { useState } from "react";

const LIMITS = [
  ["SEO Title", 60],
  ["SEO Meta Description", 160],
  ["X / Twitter Post", 280],
  ["LinkedIn Headline", 220],
  ["Threads Post", 500],
  ["Instagram Bio", 150],
  ["YouTube Title", 100],
] as const;

export default function SocialCharCounter() {
  const [text, setText] = useState("Drafting concise copy that fits across platforms.");

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-36 w-full rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {LIMITS.map(([label, max]) => {
          const pct = Math.min(100, Math.round((text.length / max) * 100));
          const over = text.length > max;
          return (
            <div key={label} className="space-y-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/50">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-zinc-800 dark:text-zinc-200">{label}</span>
                <span className={`font-mono ${over ? "text-red-600 dark:text-red-400" : "text-zinc-500"}`}>{text.length}/{max}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                <div className={`h-full transition-all ${over ? "bg-red-500" : "bg-zinc-900 dark:bg-zinc-100"}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
