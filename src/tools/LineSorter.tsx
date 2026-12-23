"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

function shuffleLines(lines: string[]): string[] {
  const out = [...lines];
  const rand = new Uint32Array(out.length);
  crypto.getRandomValues(rand);
  for (let i = out.length - 1; i > 0; i--) {
    const j = rand[i] % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export default function LineSorter() {
  const [text, setText] = useState("Zebra\nApple\nMango\nBanana\nCherry");
  const [copied, setCopied] = useState(false);

  const apply = (mode: "az" | "za" | "short" | "long" | "shuffle" | "trim") => {
    let lines = text.split("\n");
    if (mode === "trim") lines = lines.map((l) => l.trim()).filter(Boolean);
    else if (mode === "az") lines.sort((a, b) => a.localeCompare(b));
    else if (mode === "za") lines.sort((a, b) => b.localeCompare(a));
    else if (mode === "short") lines.sort((a, b) => a.length - b.length);
    else if (mode === "long") lines.sort((a, b) => b.length - a.length);
    else if (mode === "shuffle") lines = shuffleLines(lines);
    setText(lines.join("\n"));
  };

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {[
          ["az", "Sort A–Z"],
          ["za", "Sort Z–A"],
          ["short", "Shortest First"],
          ["long", "Longest First"],
          ["shuffle", "Shuffle"],
          ["trim", "Trim & Drop Empty"],
        ].map(([k, label]) => (
          <button key={k} onClick={() => apply(k as "az")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:border-emerald-500/50">
            {label}
          </button>
        ))}
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-72 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-900 dark:text-zinc-100" />
    </div>
  );
}
