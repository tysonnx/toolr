"use client";
import { useMemo, useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";

const SAMPLE = `{
  "basics": {
    "name": "Alex Rivera",
    "label": "Full-Stack Engineer",
    "email": "alex@example.com",
    "summary": "Building reliable local-first web software."
  },
  "work": [
    {
      "name": "Acme Cloud",
      "position": "Senior Engineer",
      "startDate": "2023-01",
      "highlights": ["Cut LCP by 48%"]
    }
  ],
  "skills": [
    { "name": "Web", "keywords": ["TypeScript", "React", "Next.js"] }
  ]
}`;

export default function ResumeJsonEditor() {
  const [raw, setRaw] = useState(SAMPLE);

  const check = useMemo(() => {
    try {
      const obj = JSON.parse(raw) as Record<string, unknown>;
      const issues: string[] = [];
      if (!obj.basics || typeof obj.basics !== "object") issues.push("Missing 'basics' object");
      else {
        const b = obj.basics as Record<string, unknown>;
        if (!b.name) issues.push("Missing basics.name");
        if (!b.email) issues.push("Missing basics.email");
      }
      if (!Array.isArray(obj.work)) issues.push("Missing 'work' array");
      if (!Array.isArray(obj.skills)) issues.push("Missing 'skills' array");
      return { ok: issues.length === 0, issues, obj, error: null };
    } catch (e) {
      return { ok: false, issues: [], obj: null, error: (e as Error).message };
    }
  }, [raw]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-4 py-3 text-xs">
        {check.error ? (
          <span className="inline-flex items-center gap-1.5 text-red-600 dark:text-red-400"><AlertCircle className="h-4 w-4" /> Invalid JSON: {check.error}</span>
        ) : check.ok ? (
          <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400"><CheckCircle2 className="h-4 w-4" /> Valid JSON Resume structure</span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300"><AlertCircle className="h-4 w-4" /> Issues: {check.issues.join(" • ")}</span>
        )}
        <button
          onClick={() => check.obj && setRaw(JSON.stringify(check.obj, null, 2))}
          className="ml-auto rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1 text-xs text-zinc-800 dark:text-zinc-200 hover:border-emerald-500/50"
        >
          Format JSON
        </button>
      </div>
      <textarea value={raw} onChange={(e) => setRaw(e.target.value)} spellCheck={false} className="h-96 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
    </div>
  );
}
