"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

function toZod(v: unknown, indent = 2): string {
  if (v === null) return "z.null()";
  if (typeof v === "boolean") return "z.boolean()";
  if (typeof v === "number") return "z.number()";
  if (typeof v === "string") return "z.string()";
  if (Array.isArray(v)) return v.length ? `z.array(${toZod(v[0], indent)})` : "z.array(z.unknown())";
  const pad = " ".repeat(indent);
  const close = " ".repeat(indent - 2);
  const entries = Object.entries(v as Record<string, unknown>).map(([k, val]) => `${pad}${/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${toZod(val, indent + 2)},`);
  return `z.object({\n${entries.join("\n")}\n${close}})`;
}

export default function JsonToZodSchema() {
  const [input, setInput] = useState('{\n  "id": 42,\n  "email": "dev@example.com",\n  "verified": true,\n  "tags": ["next", "ts"]\n}');
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    try {
      return { out: `import { z } from "zod";\n\nexport const schema = ${toZod(JSON.parse(input))};`, err: null };
    } catch (e) {
      return { out: "", err: (e as Error).message };
    }
  }, [input]);

  const copy = async () => {
    await navigator.clipboard.writeText(result.out);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Zod Schema</button></div>
      {result.err && <p className="text-xs text-red-600 dark:text-red-400">{result.err}</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} spellCheck={false} className="h-64 rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <pre className="h-64 overflow-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/50">{result.out}</pre>
      </div>
    </div>
  );
}
