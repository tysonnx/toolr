"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

function parseScalar(s: string): unknown {
  const t = s.trim();
  if (t === "true") return true;
  if (t === "false") return false;
  if (t === "null" || t === "~") return null;
  if (/^-?\d+(\.\d+)?$/.test(t)) return Number(t);
  if ((t.startsWith('"') && t.endsWith('"')) || (t.startsWith("'") && t.endsWith("'"))) return t.slice(1, -1);
  if (t.startsWith("[") && t.endsWith("]")) {
    return t.slice(1, -1).split(",").map((x) => parseScalar(x)).filter((x) => x !== "");
  }
  return t;
}

function parseSimpleYaml(yaml: string): Record<string, unknown> {
  const root: Record<string, unknown> = {};
  const stack: { indent: number; obj: Record<string, unknown> }[] = [{ indent: -1, obj: root }];
  for (const raw of yaml.split("\n")) {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const indent = raw.search(/\S/);
    while (stack.length > 1 && stack[stack.length - 1].indent >= indent) stack.pop();
    const parent = stack[stack.length - 1].obj;
    if (trimmed.startsWith("- ")) {
      const lastKey = Object.keys(parent).pop();
      if (lastKey) {
        if (!Array.isArray(parent[lastKey])) parent[lastKey] = [];
        (parent[lastKey] as unknown[]).push(parseScalar(trimmed.slice(2)));
      }
      continue;
    }
    const colon = trimmed.indexOf(":");
    if (colon === -1) continue;
    const key = trimmed.slice(0, colon).trim();
    const rest = trimmed.slice(colon + 1).trim();
    if (rest === "") {
      const child: Record<string, unknown> = {};
      parent[key] = child;
      stack.push({ indent, obj: child });
    } else {
      parent[key] = parseScalar(rest);
    }
  }
  return root;
}

const SAMPLE = `name: toolr\noffline: true\ncost: 0\nstack:\n  - nextjs\n  - typescript\n  - tailwind\nmeta:\n  privacy: local-only`;

export default function YamlToJson() {
  const [yaml, setYaml] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const json = useMemo(() => JSON.stringify(parseSimpleYaml(yaml), null, 2), [yaml]);

  const copy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy JSON</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={yaml} onChange={(e) => setYaml(e.target.value)} spellCheck={false} className="h-72 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={json} className="h-72 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
