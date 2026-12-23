"use client";
import { useState } from "react";
import { Check, Copy, Plus, Trash2 } from "lucide-react";

interface Pair { id: number; k: string; v: string; }

export default function QueryStringBuilder() {
  const [base, setBase] = useState("https://example.com/search");
  const [pairs, setPairs] = useState<Pair[]>([
    { id: 1, k: "q", v: "browser tools" },
    { id: 2, k: "page", v: "1" },
  ]);
  const [copied, setCopied] = useState(false);

  const params = new URLSearchParams();
  pairs.forEach((p) => { if (p.k.trim()) params.append(p.k.trim(), p.v); });
  const qs = params.toString();
  const full = qs ? `${base}?${qs}` : base;

  const copy = async () => {
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={base} onChange={(e) => setBase(e.target.value)} className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <button onClick={() => setPairs((l) => [...l, { id: Date.now(), k: "", v: "" }])} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-900"><Plus className="h-3.5 w-3.5" /> Param</button>
      </div>
      <div className="space-y-2">
        {pairs.map((p) => (
          <div key={p.id} className="grid grid-cols-[1fr_1fr_32px] gap-2">
            <input value={p.k} onChange={(e) => setPairs((l) => l.map((x) => (x.id === p.id ? { ...x, k: e.target.value } : x)))} placeholder="key" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
            <input value={p.v} onChange={(e) => setPairs((l) => l.map((x) => (x.id === p.id ? { ...x, v: e.target.value } : x)))} placeholder="value" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
            <button onClick={() => setPairs((l) => l.filter((x) => x.id !== p.id))} className="text-zinc-400 hover:text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
        <code className="break-all font-mono text-xs text-zinc-900 dark:text-zinc-100">{full}</code>
        <button onClick={copy} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
