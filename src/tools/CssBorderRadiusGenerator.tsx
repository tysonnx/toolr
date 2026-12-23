"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CssBorderRadiusGenerator() {
  const [tl, setTl] = useState(24);
  const [tr, setTr] = useState(8);
  const [br, setBr] = useState(24);
  const [bl, setBl] = useState(8);
  const [copied, setCopied] = useState(false);

  const val = `${tl}px ${tr}px ${br}px ${bl}px`;
  const full = `border-radius: ${val};`;

  const copy = async () => {
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex h-56 items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="h-36 w-52 border-2 border-emerald-400 bg-emerald-500/20 transition-all" style={{ borderRadius: val }} />
      </div>
      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-4">
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Top-Left ({tl}px)<input type="range" min={0} max={100} value={tl} onChange={(e) => setTl(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Top-Right ({tr}px)<input type="range" min={0} max={100} value={tr} onChange={(e) => setTr(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Bottom-Right ({br}px)<input type="range" min={0} max={100} value={br} onChange={(e) => setBr(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Bottom-Left ({bl}px)<input type="range" min={0} max={100} value={bl} onChange={(e) => setBl(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3">
        <code className="font-mono text-xs text-emerald-700 dark:text-emerald-300">{full}</code>
        <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
