"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

function toYaml(val: unknown, indent = 0): string {
  const pad = "  ".repeat(indent);
  if (val === null || val === undefined) return "null";
  if (typeof val === "boolean" || typeof val === "number") return String(val);
  if (typeof val === "string") return /[:#\n]/.test(val) || val === "" ? JSON.stringify(val) : val;
  if (Array.isArray(val)) {
    if (val.length === 0) return "[]";
    return val
      .map((item) => {
        if (item !== null && typeof item === "object") {
          const inner = toYaml(item, indent + 1);
          return `${pad}- ${inner.trimStart()}`;
        }
        return `${pad}- ${toYaml(item, indent + 1)}`;
      })
      .join("\n");
  }
  const entries = Object.entries(val as Record<string, unknown>);
  if (entries.length === 0) return "{}";
  return entries
    .map(([k, v]) => {
      if (v !== null && typeof v === "object" && (!Array.isArray(v) ? Object.keys(v).length > 0 : v.length > 0)) {
        return `${pad}${k}:\n${toYaml(v, indent + 1)}`;
      }
      return `${pad}${k}: ${toYaml(v, indent + 1)}`;
    })
    .join("\n");
}

const SAMPLE = `{\n  "name": "toolr",\n  "offline": true,\n  "categories": ["image", "pdf", "dev"],\n  "pricing": { "monthly": 0, "signup": false }\n}`;

export default function JsonToYaml() {
  const [input, setInput] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const { yaml, error } = useMemo(() => {
    try {
      return { yaml: toYaml(JSON.parse(input)), error: null };
    } catch (e) {
      return { yaml: "", error: (e as Error).message };
    }
  }, [input]);

  const copy = async () => {
    await navigator.clipboard.writeText(yaml);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      {error && <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">{error}</div>}
      <div className="flex justify-end">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy YAML</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} className="h-72 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={yaml} className="h-72 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
