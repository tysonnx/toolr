"use client";
import { useState } from "react";

export default function CoinToss() {
  const [result, setResult] = useState<"Heads" | "Tails" | null>(null);
  const [history, setHistory] = useState<("Heads" | "Tails")[]>([]);

  const flip = () => {
    const r: "Heads" | "Tails" = crypto.getRandomValues(new Uint8Array(1))[0] % 2 === 0 ? "Heads" : "Tails";
    setResult(r);
    setHistory((h) => [r, ...h].slice(0, 30));
  };

  const heads = history.filter((x) => x === "Heads").length;
  const tails = history.length - heads;

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8 text-center">
      <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border-4 border-emerald-500/60 bg-white dark:bg-zinc-950 text-xl font-bold text-emerald-600 dark:text-emerald-400 shadow-lg">
        {result ?? "FLIP"}
      </div>
      <div className="flex justify-center gap-3">
        <button onClick={flip} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">Flip Coin</button>
        <button onClick={() => { setResult(null); setHistory([]); }} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">Reset</button>
      </div>
      <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">Heads: {heads} • Tails: {tails} • Total: {history.length}</p>
      {history.length > 0 && (
        <div className="flex flex-wrap justify-center gap-1.5">
          {history.map((h, i) => (
            <span key={i} className={`rounded px-2 py-0.5 text-[10px] font-semibold ${h === "Heads" ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300" : "bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300"}`}>
              {h[0]}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
