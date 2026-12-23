"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

const WORDS = ["lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit", "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore", "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud", "exercitation", "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo", "consequat", "duis", "aute", "irure", "in", "reprehenderit", "voluptate", "velit", "esse", "cillum", "eu", "fugiat", "nulla", "pariatur"];

export default function LoremIpsumGenerator() {
  const [unit, setUnit] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [count, setCount] = useState(3);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const pick = (n: number) => {
      const res: string[] = [];
      for (let i = 0; i < n; i++) res.push(WORDS[(i * 7 + n * 3) % WORDS.length]);
      return res;
    };
    if (unit === "words") return pick(count).join(" ");
    const makeSentence = (seed: number) => {
      const len = 9 + (seed % 7);
      const ws = Array.from({ length: len }, (_, j) => WORDS[(seed * 5 + j * 3) % WORDS.length]);
      ws[0] = ws[0][0].toUpperCase() + ws[0].slice(1);
      return ws.join(" ") + ".";
    };
    if (unit === "sentences") return Array.from({ length: count }, (_, i) => makeSentence(i + 1)).join(" ");
    return Array.from({ length: count }, (_, p) => Array.from({ length: 4 }, (_, s) => makeSentence(p * 4 + s + 1)).join(" ")).join("\n\n");
  }, [unit, count]);

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <input type="number" min={1} max={100} value={count} onChange={(e) => setCount(Math.max(1, Math.min(100, Number(e.target.value))))} className="w-24 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <select value={unit} onChange={(e) => setUnit(e.target.value as typeof unit)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
          <option value="paragraphs">Paragraphs</option>
          <option value="sentences">Sentences</option>
          <option value="words">Words</option>
        </select>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Text
        </button>
      </div>
      <textarea readOnly value={output} className="h-72 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm leading-relaxed text-zinc-800 dark:text-zinc-200" />
    </div>
  );
}
