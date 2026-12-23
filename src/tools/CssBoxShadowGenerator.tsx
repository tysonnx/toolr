"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CssBoxShadowGenerator() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(14);
  const [blur, setBlur] = useState(36);
  const [spread, setSpread] = useState(-6);
  const [alpha, setAlpha] = useState(0.45);
  const [color, setColor] = useState("#10b981");
  const [copied, setCopied] = useState(false);

  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  const shadow = `${x}px ${y}px ${blur}px ${spread}px rgba(${r}, ${g}, ${b}, ${alpha})`;
  const full = `box-shadow: ${shadow};`;

  const copy = async () => {
    await navigator.clipboard.writeText(full);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex h-56 items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
        <div className="flex h-28 w-48 items-center justify-center rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 text-xs font-medium text-zinc-800 dark:text-zinc-200" style={{ boxShadow: shadow }}>
          Preview Box
        </div>
      </div>
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-3">
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Offset X ({x}px)<input type="range" min={-50} max={50} value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Offset Y ({y}px)<input type="range" min={-50} max={50} value={y} onChange={(e) => setY(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Blur ({blur}px)<input type="range" min={0} max={100} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Spread ({spread}px)<input type="range" min={-30} max={40} value={spread} onChange={(e) => setSpread(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
        <label className="text-xs text-zinc-600 dark:text-zinc-400">Opacity ({alpha})<input type="range" min={0} max={1} step={0.05} value={alpha} onChange={(e) => setAlpha(Number(e.target.value))} className="w-full accent-emerald-500" /></label>
        <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">Shadow Color<input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-7 w-12 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" /></label>
      </div>
      <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3">
        <code className="font-mono text-xs text-emerald-700 dark:text-emerald-300">{full}</code>
        <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
