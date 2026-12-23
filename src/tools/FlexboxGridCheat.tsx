"use client";
import { useState } from "react";
import { Check } from "lucide-react";

const SNIPPETS = [
  { name: "Center Anything (Flex)", code: "display: flex; align-items: center; justify-content: center;" },
  { name: "Center Anything (Grid)", code: "display: grid; place-items: center;" },
  { name: "Responsive Auto-Fit Cards", code: "display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem;" },
  { name: "12-Column Grid", code: "display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: 16px;" },
  { name: "Sticky Header + Scroll Body", code: "display: grid; grid-template-rows: auto 1fr auto; min-height: 100dvh;" },
  { name: "Sidebar + Fluid Main", code: "display: grid; grid-template-columns: 260px 1fr; gap: 24px;" },
  { name: "Space Between Row", code: "display: flex; align-items: center; justify-content: space-between; gap: 12px;" },
  { name: "Wrap Chips/Tags", code: "display: flex; flex-wrap: wrap; gap: 8px;" },
];

export default function FlexboxGridCheat() {
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (name: string, code: string) => {
    await navigator.clipboard.writeText(code);
    setCopied(name);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {SNIPPETS.map((s) => (
        <button key={s.name} onClick={() => copy(s.name, s.code)} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-left hover:border-emerald-500/50">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            <span>{s.name}</span>
            {copied === s.name && <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400"><Check className="h-3 w-3" /> Copied</span>}
          </div>
          <code className="mt-2 block font-mono text-[11px] text-emerald-700 dark:text-emerald-300 break-words">{s.code}</code>
        </button>
      ))}
    </div>
  );
}
