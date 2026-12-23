"use client";
import { useMemo, useState } from "react";

export default function NumberBaseConverter() {
  const [input, setInput] = useState("255");
  const [base, setBase] = useState<2 | 8 | 10 | 16>(10);

  const values = useMemo(() => {
    const clean = input.trim();
    if (!clean) return null;
    const num = parseInt(clean, base);
    if (Number.isNaN(num)) return null;
    return {
      bin: num.toString(2),
      oct: num.toString(8),
      dec: num.toString(10),
      hex: num.toString(16).toUpperCase(),
    };
  }, [input, base]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <select
          value={base}
          onChange={(e) => setBase(Number(e.target.value) as 2 | 8 | 10 | 16)}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
        >
          <option value={10}>Decimal (Base 10)</option>
          <option value={16}>Hexadecimal (Base 16)</option>
          <option value={2}>Binary (Base 2)</option>
          <option value={8}>Octal (Base 8)</option>
        </select>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 font-mono text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
        />
      </div>

      {!values ? (
        <p className="text-xs text-red-600 dark:text-red-400">Invalid number for base {base}.</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ["Binary (Base 2)", values.bin],
            ["Octal (Base 8)", values.oct],
            ["Decimal (Base 10)", values.dec],
            ["Hex (Base 16)", values.hex],
          ].map(([label, val]) => (
            <div key={label} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-4 py-3">
              <p className="text-[10px] uppercase tracking-wider text-zinc-500">{label}</p>
              <code className="mt-1 block break-all font-mono text-sm text-emerald-700 dark:text-emerald-300">{val}</code>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}