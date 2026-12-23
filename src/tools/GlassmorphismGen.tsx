"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function GlassmorphismGen() {
  const [blur, setBlur] = useState(12);
  const [alpha, setAlpha] = useState(0.55);
  const [copied, setCopied] = useState(false);

  const css = `background: rgba(255, 255, 255, ${alpha});\nbackdrop-filter: blur(${blur}px);\n-webkit-backdrop-filter: blur(${blur}px);\nborder: 1px solid rgba(255, 255, 255, 0.25);`;

  const copy = async () => {
    await navigator.clipboard.writeText(css);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 bg-gradient-to-br from-emerald-600 to-zinc-900 dark:border-zinc-800">
        <div
          className="rounded-2xl border border-white/25 px-8 py-6 text-sm font-medium text-zinc-900"
          style={{ background: `rgba(255,255,255,${alpha})`, backdropFilter: `blur(${blur}px)` }}
        >
          Frosted Surface Preview
        </div>
      </div>
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/50">
        <label className="text-zinc-600 dark:text-zinc-400">Blur ({blur}px)<input type="range" min={0} max={32} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full" /></label>
        <label className="text-zinc-600 dark:text-zinc-400">Surface Opacity ({alpha})<input type="range" min={0.05} max={0.95} step={0.05} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full" /></label>
      </div>
      <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy CSS</button></div>
        <pre className="font-mono text-xs">{css}</pre>
      </div>
    </div>
  );
}
