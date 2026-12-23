"use client";
import { useState } from "react";
import { Check } from "lucide-react";

function mix(hex: string, target: [number, number, number], amount: number) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const nr = Math.round(r + (target[0] - r) * amount);
  const ng = Math.round(g + (target[1] - g) * amount);
  const nb = Math.round(b + (target[2] - b) * amount);
  return `#${nr.toString(16).padStart(2, "0")}${ng.toString(16).padStart(2, "0")}${nb.toString(16).padStart(2, "0")}`;
}

const STEPS: [number, "l" | "d", number][] = [
  [50, "l", 0.92], [100, "l", 0.82], [200, "l", 0.66], [300, "l", 0.48], [400, "l", 0.25],
  [500, "l", 0], [600, "d", 0.16], [700, "d", 0.34], [800, "d", 0.52], [900, "d", 0.68], [950, "d", 0.82],
];

export default function HexToTailwind() {
  const [hex, setHex] = useState("#059669");
  const [copied, setCopied] = useState<string | null>(null);

  const safeHex = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : "#059669";
  const shades = STEPS.map(([step, dir, amt]) => ({
    step,
    hex: mix(safeHex, dir === "l" ? [255, 255, 255] : [9, 9, 11], amt),
  }));

  const copy = async (val: string) => {
    await navigator.clipboard.writeText(val);
    setCopied(val);
    setTimeout(() => setCopied(null), 1000);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input type="color" value={safeHex} onChange={(e) => setHex(e.target.value)} className="h-10 w-12 cursor-pointer rounded-lg border border-zinc-200 dark:border-zinc-800" />
        <input value={hex} onChange={(e) => setHex(e.target.value)} className="w-32 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-6">
        {shades.map((s) => (
          <button key={s.step} onClick={() => copy(s.hex)} className="overflow-hidden rounded-xl border border-zinc-200 bg-white text-left dark:border-zinc-800 dark:bg-zinc-950">
            <div className="h-14 w-full" style={{ backgroundColor: s.hex }} />
            <div className="flex items-center justify-between px-2.5 py-2 text-[11px]">
              <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">{s.step}</span>
              <span className="font-mono text-zinc-500">{copied === s.hex ? <Check className="h-3 w-3 text-emerald-500" /> : s.hex}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
