"use client";
import { useState } from "react";

export default function DiceRoller() {
  const [sides, setSides] = useState(6);
  const [count, setCount] = useState(2);
  const [rolls, setRolls] = useState<number[]>([]);

  const roll = () => {
    const arr = new Uint32Array(count);
    crypto.getRandomValues(arr);
    setRolls(Array.from(arr, (n) => (n % sides) + 1));
  };

  const sum = rolls.reduce((a, b) => a + b, 0);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="flex flex-wrap items-end gap-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Dice Type
          <select value={sides} onChange={(e) => setSides(Number(e.target.value))} className="block rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100">
            {[4, 6, 8, 10, 12, 20, 100].map((d) => <option key={d} value={d}>d{d}</option>)}
          </select>
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Count
          <input type="number" min={1} max={20} value={count} onChange={(e) => setCount(Math.max(1, Math.min(20, Number(e.target.value))))} className="block w-24 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        </label>
        <button onClick={roll} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-6 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">Roll {count}d{sides}</button>
      </div>
      {rolls.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap gap-2">
            {rolls.map((r, i) => (
              <span key={i} className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/40 bg-white dark:bg-zinc-950 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
                {r}
              </span>
            ))}
          </div>
          <p className="font-mono text-sm text-zinc-700 dark:text-zinc-300">Total Sum: <strong className="text-emerald-700 dark:text-emerald-300">{sum}</strong></p>
        </div>
      )}
    </div>
  );
}
