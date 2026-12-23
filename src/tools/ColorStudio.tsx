"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const n = parseInt(clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHsl(r: number, g: number, b: number): string {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      default:
        h = (rn - gn) / d + 4;
    }
    h /= 6;
  }
  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

function luminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

function contrastRatio(hex1: string, hex2: string): number {
  const l1 = luminance(...hexToRgb(hex1));
  const l2 = luminance(...hexToRgb(hex2));
  const [light, dark] = l1 > l2 ? [l1, l2] : [l2, l1];
  return (light + 0.05) / (dark + 0.05);
}

export default function ColorStudio() {
  const [bg, setBg] = useState("#10b981");
  const [fg, setFg] = useState("#09090b");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const info = useMemo(() => {
    const [r, g, b] = hexToRgb(bg);
    const ratio = contrastRatio(bg, fg);
    return {
      hex: bg.toUpperCase(),
      rgb: `rgb(${r}, ${g}, ${b})`,
      hsl: rgbToHsl(r, g, b),
      ratio,
      aa: ratio >= 4.5,
      aaa: ratio >= 7,
    };
  }, [bg, fg]);

  const copy = async (key: string, val: string) => {
    await navigator.clipboard.writeText(val);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1200);
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-4">
        <div
          style={{ backgroundColor: bg, color: fg }}
          className="flex h-44 flex-col items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6 text-center"
        >
          <p className="text-2xl font-bold tracking-tight">Toolr Preview</p>
          <p className="mt-1 text-xs opacity-80">
            Contrast ratio: {info.ratio.toFixed(2)}:1
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <label className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3 py-2 text-xs text-zinc-700 dark:text-zinc-300">
            <span>Background</span>
            <input
              type="color"
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              className="h-7 w-10 cursor-pointer bg-transparent"
            />
          </label>
          <label className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 px-3 py-2 text-xs text-zinc-700 dark:text-zinc-300">
            <span>Text</span>
            <input
              type="color"
              value={fg}
              onChange={(e) => setFg(e.target.value)}
              className="h-7 w-10 cursor-pointer bg-transparent"
            />
          </label>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
        {(
          [
            ["HEX", info.hex],
            ["RGB", info.rgb],
            ["HSL", info.hsl],
          ] as const
        ).map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5"
          >
            <div>
              <p className="text-[10px] uppercase tracking-wider text-zinc-500">{label}</p>
              <code className="font-mono text-xs text-zinc-900 dark:text-zinc-100">{value}</code>
            </div>
            <button
              onClick={() => copy(label, value)}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-1.5 text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400"
            >
              {copiedKey === label ? (
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        ))}

        <div className="flex gap-2 pt-2">
          <span
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              info.aa
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                : "bg-red-500/10 text-red-700 dark:text-red-300 border border-red-500/30"
            }`}
          >
            WCAG AA: {info.aa ? "Pass" : "Fail"}
          </span>
          <span
            className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
              info.aaa
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            }`}
          >
            WCAG AAA: {info.aaa ? "Pass" : "Fail"}
          </span>
        </div>
      </div>
    </div>
  );
}