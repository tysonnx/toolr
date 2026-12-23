"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function SkillsMatrixBuilder() {
  const [raw, setRaw] = useState("Languages: TypeScript, Python, SQL\nFrontend: React, Next.js, Tailwind\nCloud: AWS, Docker, GitHub Actions");
  const [sep, setSep] = useState<"comma" | "pipe" | "md">("comma");
  const [copied, setCopied] = useState(false);

  const formatted = useMemo(() => {
    return raw
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((line) => {
        const [group, itemsRaw] = line.split(":");
        if (!itemsRaw) return line;
        const items = itemsRaw.split(",").map((s) => s.trim()).filter(Boolean);
        if (sep === "pipe") return `${group.trim()} — ${items.join(" | ")}`;
        if (sep === "md") return `**${group.trim()}:** ${items.join(", ")}`;
        return `${group.trim()}: ${items.join(", ")}`;
      })
      .join("\n");
  }, [raw, sep]);

  const copy = async () => {
    await navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["comma", "pipe", "md"] as const).map((m) => (
          <button key={m} onClick={() => setSep(m)} className={`rounded-lg px-3 py-1.5 text-xs ${sep === m ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
            {m === "comma" ? "ATS Clean (Comma)" : m === "pipe" ? "Pipe Separated" : "Markdown Bold"}
          </button>
        ))}
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} className="h-48 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={formatted} className="h-48 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
