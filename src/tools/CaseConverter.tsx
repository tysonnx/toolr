"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

function splitWords(text: string): string[] {
  return text
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.toLowerCase());
}

export default function CaseConverter() {
  const [input, setInput] = useState("hello world from toolr");
  const [copied, setCopied] = useState<string | null>(null);

  const words = splitWords(input);
  const outputs = [
    ["camelCase", words.map((w, i) => (i === 0 ? w : w[0].toUpperCase() + w.slice(1))).join("")],
    ["PascalCase", words.map((w) => w[0].toUpperCase() + w.slice(1)).join("")],
    ["snake_case", words.join("_")],
    ["kebab-case", words.join("-")],
    ["CONSTANT_CASE", words.join("_").toUpperCase()],
    ["Title Case", words.map((w) => w[0].toUpperCase() + w.slice(1)).join(" ")],
    ["UPPERCASE", input.toUpperCase()],
    ["lowercase", input.toLowerCase()],
  ] as const;

  const copy = async (label: string, val: string) => {
    await navigator.clipboard.writeText(val);
    setCopied(label);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-4">
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type or paste text..."
        className="h-28 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
      />
      <div className="grid gap-2.5 sm:grid-cols-2">
        {outputs.map(([label, val]) => (
          <div
            key={label}
            className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-3.5 py-2.5"
          >
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500">{label}</p>
              <code className="block truncate font-mono text-xs text-emerald-700 dark:text-emerald-300">{val || "—"}</code>
            </div>
            <button
              onClick={() => copy(label, val)}
              className="shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-1.5 text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              {copied === label ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}