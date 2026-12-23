"use client";
import { useState } from "react";
import { Check } from "lucide-react";

export default function ResumeFilenameFormatter() {
  const [first, setFirst] = useState("Alex");
  const [last, setLast] = useState("Rivera");
  const [role, setRole] = useState("Senior Software Engineer");
  const [year, setYear] = useState("2026");
  const [ext, setExt] = useState("pdf");
  const [copied, setCopied] = useState<string | null>(null);

  const f = first.trim().replace(/[^a-zA-Z0-9]/g, "");
  const l = last.trim().replace(/[^a-zA-Z0-9]/g, "");
  const r = role.trim().replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_|_$/g, "");
  const rDash = role.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const suggestions = [
    `${f}_${l}_Resume.${ext}`,
    `${f}_${l}_${r}_Resume.${ext}`,
    `${f}_${l}_Resume_${year}.${ext}`,
    `${f.toLowerCase()}-${l.toLowerCase()}-${rDash}.${ext}`,
    `${f}_${l}_CV_${year}.${ext}`,
  ];

  const copy = async (s: string) => {
    await navigator.clipboard.writeText(s);
    setCopied(s);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <input value={first} onChange={(e) => setFirst(e.target.value)} placeholder="First name" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={last} onChange={(e) => setLast(e.target.value)} placeholder="Last name" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 sm:col-span-2" />
        <div className="flex gap-2">
          <input value={year} onChange={(e) => setYear(e.target.value)} className="w-20 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
          <select value={ext} onChange={(e) => setExt(e.target.value)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value="pdf">pdf</option><option value="docx">docx</option></select>
        </div>
      </div>
      <div className="space-y-2">
        {suggestions.map((s) => (
          <button key={s} onClick={() => copy(s)} className="flex w-full items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 font-mono text-xs text-emerald-700 dark:text-emerald-300 hover:border-emerald-500/50">
            <span>{s}</span>
            {copied === s && <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400"><Check className="h-3 w-3" /> Copied</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
