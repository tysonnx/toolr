"use client";
import { useState } from "react";

const TABLE: [number, string][] = [
  [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"],
  [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
];

function toRoman(num: number): string {
  if (num < 1 || num > 3999) return "Out of range (1–3999)";
  let n = Math.floor(num);
  let out = "";
  for (const [val, sym] of TABLE) {
    while (n >= val) { out += sym; n -= val; }
  }
  return out;
}

function fromRoman(str: string): number {
  const map: Record<string, number> = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  const s = str.toUpperCase().replace(/[^IVXLCDM]/g, "");
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const cur = map[s[i]];
    const next = map[s[i + 1]] || 0;
    total += cur < next ? -cur : cur;
  }
  return total;
}

export default function RomanNumeralConv() {
  const [num, setNum] = useState(2026);
  const [roman, setRoman] = useState("MMXXVI");

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Integer → Roman</p>
        <input type="number" min={1} max={3999} value={num} onChange={(e) => setNum(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <p className="font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{toRoman(num)}</p>
      </div>
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Roman → Integer</p>
        <input value={roman} onChange={(e) => setRoman(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-sm uppercase text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <p className="font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{fromRoman(roman)}</p>
      </div>
    </div>
  );
}
