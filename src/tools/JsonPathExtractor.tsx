"use client";
import { useMemo, useState } from "react";

const FORBIDDEN = new Set(["__proto__", "constructor", "prototype"]);

function extractJsonPath(json: string, path: string): { out: string; err: string | null } {
  try {
    let cur: unknown = JSON.parse(json);
    const segments = path.split(".").map((s) => s.trim()).filter(Boolean);
    for (const seg of segments) {
      if (FORBIDDEN.has(seg) || cur === null || typeof cur !== "object") {
        return { out: "undefined", err: null };
      }
      cur = (cur as Record<string, unknown>)[seg];
    }
    return { out: JSON.stringify(cur, null, 2) ?? "undefined", err: null };
  } catch (e) {
    return { out: "", err: (e as Error).message };
  }
}

export default function JsonPathExtractor() {
  const [json, setJson] = useState('{\n  "user": { "name": "Alex", "roles": ["admin", "dev"] },\n  "stats": { "tools": 300 }\n}');
  const [path, setPath] = useState("user.roles.1");

  const result = useMemo(() => extractJsonPath(json, path), [json, path]);

  return (
    <div className="space-y-4">
      <input value={path} onChange={(e) => setPath(e.target.value)} placeholder="e.g. user.roles.0" className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 font-mono text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      {result.err && <p className="text-xs text-red-600 dark:text-red-400">{result.err}</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={json} onChange={(e) => setJson(e.target.value)} spellCheck={false} className="h-60 rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <pre className="h-60 overflow-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100">{result.out}</pre>
      </div>
    </div>
  );
}
