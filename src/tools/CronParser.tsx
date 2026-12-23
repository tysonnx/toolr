"use client";
import { useMemo, useState } from "react";

const FIELD_NAMES = ["Minute", "Hour", "Day of Month", "Month", "Day of Week"];

function describeField(value: string, label: string): string {
  if (value === "*") return `every ${label.toLowerCase()}`;
  if (value.startsWith("*/")) return `every ${value.slice(2)} ${label.toLowerCase()}(s)`;
  if (value.includes(",")) return `${label}s ${value}`;
  if (value.includes("-")) return `${label} range ${value}`;
  return `${label} ${value}`;
}

function matchField(value: string, num: number): boolean {
  if (value === "*") return true;
  return value.split(",").some((part) => {
    if (part.startsWith("*/")) {
      const step = Number(part.slice(2));
      return step > 0 && num % step === 0;
    }
    if (part.includes("-")) {
      const [start, end] = part.split("-").map(Number);
      return num >= start && num <= end;
    }
    return Number(part) === num;
  });
}

function nextRuns(parts: string[], count = 5): Date[] {
  const results: Date[] = [];
  const cursor = new Date();
  cursor.setSeconds(0, 0);
  cursor.setMinutes(cursor.getMinutes() + 1);

  const [min, hr, dom, mon, dow] = parts;
  let guard = 0;

  while (results.length < count && guard < 100000) {
    guard++;
    const matches =
      matchField(min, cursor.getMinutes()) &&
      matchField(hr, cursor.getHours()) &&
      matchField(dom, cursor.getDate()) &&
      matchField(mon, cursor.getMonth() + 1) &&
      matchField(dow, cursor.getDay());

    if (matches) {
      results.push(new Date(cursor));
    }
    cursor.setMinutes(cursor.getMinutes() + 1);
  }
  return results;
}

const PRESETS = [
  { label: "Every 15 min", expr: "*/15 * * * *" },
  { label: "Hourly", expr: "0 * * * *" },
  { label: "Daily 9 AM", expr: "0 9 * * *" },
  { label: "Weekdays 9 AM", expr: "0 9 * * 1-5" },
];

export default function CronParser() {
  const [expr, setExpr] = useState("*/15 * * * *");

  const parsed = useMemo(() => {
    const parts = expr.trim().split(/\s+/);
    if (parts.length !== 5) {
      return { valid: false as const, error: "Expected 5 space-separated fields (min hour dom mon dow)." };
    }
    return {
      valid: true as const,
      parts,
      summary: parts.map((p, i) => describeField(p, FIELD_NAMES[i])).join(" • "),
      runs: nextRuns(parts, 5),
    };
  }, [expr]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.expr}
            onClick={() => setExpr(p.expr)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              expr.trim() === p.expr
                ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950"
                : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <input
        value={expr}
        onChange={(e) => setExpr(e.target.value)}
        placeholder="*/15 * * * *"
        spellCheck={false}
        className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3.5 font-mono text-base tracking-wider text-emerald-700 dark:text-emerald-300 outline-none focus:border-emerald-500/60"
      />

      {!parsed.valid ? (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs text-red-700 dark:text-red-300">
          {parsed.error}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-5 gap-2">
            {parsed.parts.map((val, i) => (
              <div
                key={FIELD_NAMES[i]}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3 text-center"
              >
                <p className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">{val}</p>
                <p className="mt-1 text-[10px] text-zinc-500">{FIELD_NAMES[i]}</p>
              </div>
            ))}
          </div>

          <p className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-2.5 text-xs text-emerald-700 dark:text-emerald-300">
            {parsed.summary}
          </p>

          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-2">
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Next 5 Runs (Local Time)</p>
            {parsed.runs.length === 0 ? (
              <p className="text-xs text-zinc-600">No upcoming run found in the next ~70 days.</p>
            ) : (
              parsed.runs.map((d, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between border-b border-zinc-900 py-1.5 font-mono text-xs text-zinc-700 dark:text-zinc-300 last:border-b-0"
                >
                  <span className="text-zinc-500">#{idx + 1}</span>
                  <span>{d.toLocaleString()}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}