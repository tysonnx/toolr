"use client";
import { useMemo, useState } from "react";

const STOP = new Set(["the", "and", "for", "with", "you", "your", "that", "this", "from", "have", "will", "are", "our", "all", "can", "was", "has", "not", "but", "into", "over", "more", "about", "what", "who", "their", "they", "been", "being", "than", "work", "working", "team", "role", "experience", "years", "strong", "ability", "including", "using", "across", "skills", "required", "preferred"]);

function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9+#.-]{3,}/g) || []).filter((w) => !STOP.has(w) && !/^\d+$/.test(w));
}

export default function ResumeKeywordMatcher() {
  const [jd, setJd] = useState("Looking for a Senior Frontend Engineer with TypeScript, React, Next.js, Tailwind, GraphQL, Docker, AWS, testing, accessibility, and CI/CD experience.");
  const [resume, setResume] = useState("Built fast web apps using TypeScript, React, Next.js, Tailwind CSS, REST APIs, and automated testing with CI/CD.");

  const result = useMemo(() => {
    const jdFreq = new Map<string, number>();
    tokenize(jd).forEach((w) => jdFreq.set(w, (jdFreq.get(w) || 0) + 1));
    const resSet = new Set(tokenize(resume));
    const topJd = Array.from(jdFreq.entries()).sort((a, b) => b[1] - a[1]).slice(0, 28).map(([w]) => w);
    const matched = topJd.filter((w) => resSet.has(w));
    const missing = topJd.filter((w) => !resSet.has(w));
    const score = topJd.length > 0 ? Math.round((matched.length / topJd.length) * 100) : 0;
    return { matched, missing, score };
  }, [jd, resume]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Job Description<textarea value={jd} onChange={(e) => setJd(e.target.value)} className="h-44 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-800 dark:text-zinc-200" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Your Resume Text<textarea value={resume} onChange={(e) => setResume(e.target.value)} className="h-44 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs text-zinc-800 dark:text-zinc-200" /></label>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5">
          <p className="text-xs text-emerald-700 dark:text-emerald-300">Keyword Match</p>
          <p className="mt-1 font-mono text-4xl font-bold text-emerald-600 dark:text-emerald-400">{result.score}%</p>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Matched ({result.matched.length})</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {result.matched.map((w) => <span key={w} className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">{w}</span>)}
          </div>
        </div>
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <p className="text-xs font-semibold text-amber-700 dark:text-amber-300">Missing ({result.missing.length})</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {result.missing.map((w) => <span key={w} className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] text-amber-700 dark:text-amber-300">{w}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}
