"use client";
import { useMemo, useState } from "react";

const UNITS = [
  { label: "Bytes (B)", factor: 1 },
  { label: "Kilobytes (KB)", factor: 1024 },
  { label: "Megabytes (MB)", factor: 1024 ** 2 },
  { label: "Gigabytes (GB)", factor: 1024 ** 3 },
  { label: "Terabytes (TB)", factor: 1024 ** 4 },
];

export default function ByteConverter() {
  const [amount, setAmount] = useState("100");
  const [unitIdx, setUnitIdx] = useState(2);

  const bytes = (Number(amount) || 0) * UNITS[unitIdx].factor;

  const rows = useMemo(
    () =>
      UNITS.map((u) => ({
        label: u.label,
        val: bytes / u.factor,
      })),
    [bytes]
  );

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          type="number"
          min="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 font-mono text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
        />
        <select
          value={unitIdx}
          onChange={(e) => setUnitIdx(Number(e.target.value))}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
        >
          {UNITS.map((u, i) => (
            <option key={u.label} value={i}>
              {u.label}
            </option>
          ))}
        </select>
      </div>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {rows.map((r) => (
          <div key={r.label} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-4 py-3">
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">{r.label}</p>
            <code className="font-mono text-sm text-emerald-700 dark:text-emerald-300">
              {r.val < 0.0001 && r.val > 0 ? r.val.toExponential(3) : Number(r.val.toFixed(6))}
            </code>
          </div>
        ))}
      </div>
    </div>
  );
}