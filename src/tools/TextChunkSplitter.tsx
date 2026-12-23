"use client";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";

export default function TextChunkSplitter() {
  const [text, setText] = useState("Split long documents, transcripts, or notes into fixed-size chunks for posts, prompts, or character-limited forms.");
  const [maxChars, setMaxChars] = useState(50);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const chunks = useMemo(() => {
    const size = Math.max(10, maxChars);
    const out: string[] = [];
    let cur = "";
    for (const word of text.split(/\s+/).filter(Boolean)) {
      const next = cur ? `${cur} ${word}` : word;
      if (next.length > size && cur) {
        out.push(cur);
        cur = word;
      } else cur = next;
    }
    if (cur) out.push(cur);
    return out;
  }, [text, maxChars]);

  const copy = async (val: string, idx: number) => {
    await navigator.clipboard.writeText(val);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1000);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
        <label className="flex items-center gap-2">Max chars / chunk<input type="number" min={10} value={maxChars} onChange={(e) => setMaxChars(Number(e.target.value))} className="w-24 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <span>{chunks.length} chunk{chunks.length === 1 ? "" : "s"}</span>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-32 w-full rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      <div className="space-y-2">
        {chunks.map((c, i) => (
          <div key={i} className="flex items-start justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 text-xs dark:border-zinc-800 dark:bg-zinc-950">
            <div className="space-y-1">
              <span className="font-mono text-[10px] text-zinc-500">Part {i + 1}/{chunks.length} ({c.length} chars)</span>
              <p className="text-zinc-800 dark:text-zinc-200">{c}</p>
            </div>
            <button onClick={() => copy(c, i)} className="shrink-0 rounded-md border border-zinc-200 px-2 py-1 text-[11px] dark:border-zinc-800">{copiedIdx === i ? <Check className="h-3 w-3 text-emerald-500" /> : "Copy"}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
