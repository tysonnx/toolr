"use client";
import { useState } from "react";

export default function GradeConverter() {
  const [pct, setPct] = useState(86);
  const clamped = Math.max(0, Math.min(100, pct));
  const letter = clamped >= 93 ? "A" : clamped >= 90 ? "A-" : clamped >= 87 ? "B+" : clamped >= 83 ? "B" : clamped >= 80 ? "B-" : clamped >= 77 ? "C+" : clamped >= 73 ? "C" : clamped >= 70 ? "C-" : clamped >= 60 ? "D" : "F";
  const gpa4 = clamped >= 93 ? 4.0 : clamped >= 90 ? 3.7 : clamped >= 87 ? 3.3 : clamped >= 83 ? 3.0 : clamped >= 80 ? 2.7 : clamped >= 77 ? 2.3 : clamped >= 73 ? 2.0 : clamped >= 70 ? 1.7 : clamped >= 60 ? 1.0 : 0.0;
  const cgpa10 = Math.min(10, clamped / 9.5);

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <label className="block space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
        Percentage Score ({clamped}%)
        <input type="range" min={0} max={100} value={clamped} onChange={(e) => setPct(Number(e.target.value))} className="w-full accent-zinc-900 dark:accent-zinc-100" />
      </label>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Letter Grade</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{letter}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">4.0 GPA</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{gpa4.toFixed(1)}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">10.0 CGPA (÷9.5)</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{cgpa10.toFixed(2)}</p></div>
      </div>
    </div>
  );
}
