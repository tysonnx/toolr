"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

function toPascal(s: string) {
  return s.replace(/(^|[_\-\s]+)([a-zA-Z0-9])/g, (_, __, c: string) => c.toUpperCase());
}

function goType(v: unknown): string {
  if (v === null) return "any";
  if (Array.isArray(v)) return v.length ? `[]${goType(v[0])}` : "[]any";
  if (typeof v === "boolean") return "bool";
  if (typeof v === "number") return Number.isInteger(v) ? "int" : "float64";
  if (typeof v === "string") return "string";
  return "map[string]any";
}

export default function JsonToGoStruct() {
  const [input, setInput] = useState('{\n  "id": 1,\n  "name": "toolr",\n  "active": true,\n  "score": 9.8,\n  "tags": ["web", "local"]\n}');
  const [structName, setStructName] = useState("Payload");
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    try {
      const obj = JSON.parse(input) as Record<string, unknown>;
      const fields = Object.entries(obj).map(([k, v]) => `\t${toPascal(k)} ${goType(v)} \`json:"${k}"\``);
      return { out: `type ${toPascal(structName) || "Payload"} struct {\n${fields.join("\n")}\n}`, err: null };
    } catch (e) {
      return { out: "", err: (e as Error).message };
    }
  }, [input, structName]);

  const copy = async () => {
    await navigator.clipboard.writeText(result.out);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={structName} onChange={(e) => setStructName(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Go Struct</button>
      </div>
      {result.err && <p className="text-xs text-red-600 dark:text-red-400">{result.err}</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} className="h-60 rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <pre className="h-60 overflow-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/50">{result.out}</pre>
      </div>
    </div>
  );
}
