"use client";
import { useState } from "react";

const ITEMS = [
  "File saved as FirstName_LastName_Resume.pdf (under 1 MB)",
  "Contact header has working email, phone, and LinkedIn/GitHub link",
  "Single-column ATS-safe headings (Experience, Skills, Education)",
  "Every experience bullet starts with a strong action verb",
  "At least 3–5 bullets include quantified numbers (%, $, time, scale)",
  "Tailored keywords match the target job description",
  "Consistent date format (e.g., Jan 2023 – Present) throughout",
  "Fits cleanly on 1 page (or 2 full pages for 7+ yrs experience)",
  "Selectable text verified (copy-paste test from exported PDF)",
  "Zero spelling, grammar, or stale company-name typos",
];

const KEY = "toolr:resume-checklist";

export default function ResumeChecklistTool() {
  const [checked, setChecked] = useState<boolean[]>(() => {
    if (typeof window === "undefined") return Array(ITEMS.length).fill(false);
    try {
      const s = localStorage.getItem(KEY);
      const parsed = s ? (JSON.parse(s) as boolean[]) : null;
      return parsed && parsed.length === ITEMS.length ? parsed : Array(ITEMS.length).fill(false);
    } catch { return Array(ITEMS.length).fill(false); }
  });

  const toggle = (i: number) => {
    const next = checked.map((v, idx) => (idx === i ? !v : v));
    setChecked(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const reset = () => {
    const next = Array(ITEMS.length).fill(false);
    setChecked(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const count = checked.filter(Boolean).length;
  const pct = Math.round((count / ITEMS.length) * 100);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Pre-Send Progress: <span className="font-mono text-emerald-600 dark:text-emerald-400">{count}/{ITEMS.length} ({pct}%)</span></span>
        <button onClick={reset} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">Reset</button>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
        <div className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
      <div className="space-y-2">
        {ITEMS.map((item, i) => (
          <label key={item} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-xs transition ${checked[i] ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700"}`}>
            <input type="checkbox" checked={checked[i]} onChange={() => toggle(i)} className="h-4 w-4 accent-emerald-500" />
            <span>{item}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
