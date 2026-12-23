"use client";
import { useState } from "react";
import { Check } from "lucide-react";

export default function CamelSnakeBatch() {
  const [input, setInput] = useState("user profile settings");
  const [copied, setCopied] = useState<string | null>(null);

  const words = input.trim().toLowerCase().replace(/[^a-z0-9\s]+/g, " ").split(/\s+/).filter(Boolean);
  const cap = (w: string) => (w ? w[0].toUpperCase() + w.slice(1) : "");

  const formats = [
    ["camelCase (JS / TS)", words.map((w, i) => (i === 0 ? w : cap(w))).join("")],
    ["PascalCase (Classes / React)", words.map(cap).join("")],
    ["snake_case (Python / SQL)", words.join("_")],
    ["CONSTANT_CASE (Env)", words.map((w) => w.toUpperCase()).join("_")],
    ["kebab-case (CSS / URL)", words.join("-")],
    ["dot.case (Keys)", words.join(".")],
  ];

  const copy = async (val: string) => {
    await navigator.clipboard.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(null), 1000);
  };

  return (
    <div className="space-y-4">
      <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type identifier phrase..." className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      <div className="grid gap-2.5 sm:grid-cols-2">
        {formats.map(([label, val]) => (
          <button key={label} onClick={() => copy(val)} className="rounded-xl border border-zinc-200 bg-white p-4 text-left hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600">
            <div className="flex items-center justify-between text-[11px] text-zinc-500">
              <span>{label}</span>
              {copied === val && <Check className="h-3 w-3 text-emerald-500" />}
            </div>
            <p className="mt-1 font-mono text-sm font-medium text-zinc-900 dark:text-zinc-100">{val || "—"}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
