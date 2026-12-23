"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CssFilterPlayground() {
  const [blur, setBlur] = useState(0);
  const [bright, setBright] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [sat, setSat] = useState(100);
  const [hue, setHue] = useState(0);
  const [copied, setCopied] = useState(false);

  const filter = `blur(${blur}px) brightness(${bright}%) contrast(${contrast}%) saturate(${sat}%) hue-rotate(${hue}deg)`;

  const copy = async () => {
    await navigator.clipboard.writeText(`filter: ${filter};`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex h-44 items-center justify-center rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <div className="h-28 w-64 rounded-xl bg-gradient-to-br from-emerald-500 via-sky-500 to-zinc-900" style={{ filter }} />
      </div>
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-xs sm:grid-cols-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <label className="text-zinc-600 dark:text-zinc-400">Blur ({blur}px)<input type="range" min={0} max={20} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full" /></label>
        <label className="text-zinc-600 dark:text-zinc-400">Bright ({bright}%)<input type="range" min={50} max={180} value={bright} onChange={(e) => setBright(Number(e.target.value))} className="w-full" /></label>
        <label className="text-zinc-600 dark:text-zinc-400">Contrast ({contrast}%)<input type="range" min={50} max={180} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="w-full" /></label>
        <label className="text-zinc-600 dark:text-zinc-400">Saturate ({sat}%)<input type="range" min={0} max={200} value={sat} onChange={(e) => setSat(Number(e.target.value))} className="w-full" /></label>
        <label className="text-zinc-600 dark:text-zinc-400">Hue ({hue}°)<input type="range" min={0} max={360} value={hue} onChange={(e) => setHue(Number(e.target.value))} className="w-full" /></label>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <code className="break-all font-mono text-xs">filter: {filter};</code>
        <button onClick={copy} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
