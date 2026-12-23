"use client";
import { useMemo, useState } from "react";

function matchField(expr: string, val: number, min: number, max: number): boolean {
  if (expr === "*") return true;
  return expr.split(",").some((part) => {
    if (part.startsWith("*/")) {
      const step = Number(part.slice(2));
      return step > 0 && val % step === 0;
    }
    if (part.includes("-")) {
      const [lo, hi] = part.split("-").map(Number);
      return val >= Math.max(min, lo) && val <= Math.min(max, hi);
    }
    return Number(part) === val;
  });
}

export default function CronNextRuns() {
  const [expr, setExpr] = useState("*/15 * * * *");
  const [count, setCount] = useState(10);

  const runs = useMemo(() => {
    const parts = expr.trim().split(/\s+/);
    if (parts.length !== 5) return [];
    const [minF, hrF, domF, monF, dowF] = parts;
    const out: string[] = [];
    const cur = new Date();
    cur.setSeconds(0, 0);
    cur.setMinutes(cur.getMinutes() + 1);
    let guard = 0;
    while (out.length < count && guard < 200000) {
      guard++;
      if (
        matchField(minF, cur.getMinutes(), 0, 59) &&
        matchField(hrF, cur.getHours(), 0, 23) &&
        matchField(domF, cur.getDate(), 1, 31) &&
        matchField(monF, cur.getMonth() + 1, 1, 12) &&
        matchField(dowF, cur.getDay(), 0, 6)
      ) {
        out.push(cur.toLocaleString());
      }
      cur.setMinutes(cur.getMinutes() + 1);
    }
    return out;
  }, [expr, count]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <input value={expr} onChange={(e) => setExpr(e.target.value)} className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2 font-mono text-sm text-emerald-700 dark:text-emerald-300" />
        <input type="number" min={1} max={25} value={count} onChange={(e) => setCount(Math.max(1, Math.min(25, Number(e.target.value))))} className="w-24 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
      </div>
      <div className="flex flex-wrap gap-2">
        {["*/15 * * * *", "0 * * * *", "0 9 * * 1-5", "30 18 * * 0"].map((p) => (
          <button key={p} onClick={() => setExpr(p)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/50">{p}</button>
        ))}
      </div>
      <div className="space-y-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        {runs.length === 0 ? <p className="text-xs text-zinc-500">Enter a valid 5-field cron expression.</p> : runs.map((r, i) => (
          <div key={i} className="flex justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-xs">
            <span className="text-zinc-500">Run #{i + 1}</span>
            <span className="text-emerald-700 dark:text-emerald-300">{r}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
