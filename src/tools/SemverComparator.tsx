"use client";
import { useState } from "react";

function parseSemver(v: string): [number, number, number] | null {
  const m = v.trim().replace(/^v/i, "").match(/^(\d+)\.(\d+)\.(\d+)/);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

export default function SemverComparator() {
  const [a, setA] = useState("1.4.2");
  const [b, setB] = useState("1.10.0");

  const pa = parseSemver(a);
  const pb = parseSemver(b);
  let cmp = "Invalid version format (use x.y.z)";
  if (pa && pb) {
    let diff = 0;
    for (let i = 0; i < 3; i++) {
      if (pa[i] !== pb[i]) {
        diff = pa[i] > pb[i] ? 1 : -1;
        break;
      }
    }
    cmp = diff === 0 ? `${a} == ${b} (Equal)` : diff > 0 ? `${a} > ${b} (Newer)` : `${a} < ${b} (Older)`;
  }

  const bump = (kind: "major" | "minor" | "patch") => {
    if (!pa) return;
    if (kind === "major") setA(`${pa[0] + 1}.0.0`);
    else if (kind === "minor") setA(`${pa[0]}.${pa[1] + 1}.0`);
    else setA(`${pa[0]}.${pa[1]}.${pa[2] + 1}`);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Version A<input value={a} onChange={(e) => setA(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Version B<input value={b} onChange={(e) => setB(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => bump("major")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/50">Bump A Major</button>
        <button onClick={() => bump("minor")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/50">Bump A Minor</button>
        <button onClick={() => bump("patch")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/50">Bump A Patch</button>
      </div>
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-5 text-center font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">
        {cmp}
      </div>
    </div>
  );
}
