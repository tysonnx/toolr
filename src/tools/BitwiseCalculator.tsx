"use client";
import { useState } from "react";

export default function BitwiseCalculator() {
  const [a, setA] = useState("42");
  const [b, setB] = useState("15");
  const [base, setBase] = useState(10);

  const na = parseInt(a, base) || 0;
  const nb = parseInt(b, base) || 0;

  const ops: [string, number][] = [
    ["A AND B (A & B)", (na & nb) >>> 0],
    ["A OR B (A | B)", (na | nb) >>> 0],
    ["A XOR B (A ^ B)", (na ^ nb) >>> 0],
    ["NOT A (~A)", (~na) >>> 0],
    ["A << 1", (na << 1) >>> 0],
    ["A >>> 1", na >>> 1],
  ];

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Input Base<select value={base} onChange={(e) => setBase(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value={10}>Decimal (10)</option><option value={16}>Hex (16)</option><option value={2}>Binary (2)</option></select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Value A<input value={a} onChange={(e) => setA(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Value B<input value={b} onChange={(e) => setB(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="space-y-2">
        {ops.map(([label, val]) => (
          <div key={label} className="grid gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs sm:grid-cols-[160px_1fr_1fr]">
            <span className="font-semibold text-zinc-700 dark:text-zinc-300">{label}</span>
            <span className="font-mono text-emerald-700 dark:text-emerald-300">DEC: {val} • HEX: 0x{val.toString(16).toUpperCase()}</span>
            <span className="font-mono text-zinc-600 dark:text-zinc-400 break-all">BIN: {val.toString(2)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
