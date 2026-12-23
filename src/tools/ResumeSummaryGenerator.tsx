"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function ResumeSummaryGenerator() {
  const [role, setRole] = useState("Full-Stack Engineer");
  const [years, setYears] = useState("5");
  const [skills, setSkills] = useState("TypeScript, Next.js, and PostgreSQL");
  const [achievement, setAchievement] = useState("cutting checkout latency by 45% across 1M+ monthly users");
  const [tone, setTone] = useState<"punchy" | "executive" | "entry">("punchy");
  const [copied, setCopied] = useState(false);

  const output =
    tone === "punchy"
      ? `${role} with ${years}+ years of hands-on experience in ${skills}. Known for ${achievement} while shipping clean, maintainable systems.`
      : tone === "executive"
      ? `Results-driven ${role} bringing ${years}+ years of leadership across ${skills}. Proven track record of ${achievement} and aligning technical execution with revenue outcomes.`
      : `Motivated ${role} specializing in ${skills}. Passionate about clean engineering and user impact, recently ${achievement}.`;

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="flex flex-wrap gap-2">
        {(["punchy", "executive", "entry"] as const).map((t) => (
          <button key={t} onClick={() => setTone(t)} className={`rounded-lg px-3 py-1.5 text-xs capitalize ${tone === t ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300"}`}>
            {t} tone
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Role Title<input value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Years Experience<input value={years} onChange={(e) => setYears(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">Top 3 Skills<input value={skills} onChange={(e) => setSkills(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">Standout Achievement<input value={achievement} onChange={(e) => setAchievement(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-500/40 bg-white dark:bg-zinc-950 p-4">
        <p className="text-sm leading-relaxed text-emerald-700 dark:text-emerald-300">{output}</p>
        <button onClick={copy} className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
    </div>
  );
}
