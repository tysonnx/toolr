"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

const SAMPLE = `# App config\nPORT=3000\nNODE_ENV=production\nAPI_KEY="demo_secret_123"\nAPP_URL=https://example.com`;

export default function EnvFormatter() {
  const [raw, setRaw] = useState(SAMPLE);
  const [maskValues, setMaskValues] = useState(false);
  const [copied, setCopied] = useState(false);

  const { entries, json } = useMemo(() => {
    const obj: Record<string, string> = {};
    const list: [string, string][] = [];
    for (const line of raw.split("\n")) {
      const t = line.trim();
      if (!t || t.startsWith("#")) continue;
      const eq = t.indexOf("=");
      if (eq === -1) continue;
      const k = t.slice(0, eq).trim();
      let v = t.slice(eq + 1).trim();
      if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
      obj[k] = v;
      list.push([k, v]);
    }
    return { entries: list, json: JSON.stringify(obj, null, 2) };
  }, [raw]);

  const sortEnv = () => {
    setRaw([...entries].sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => `${k}=${v}`).join("\n"));
  };

  const copy = async () => {
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button onClick={sortEnv} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">Sort Keys A–Z</button>
        <label className="flex items-center gap-1.5 text-xs text-zinc-700 dark:text-zinc-300"><input type="checkbox" checked={maskValues} onChange={(e) => setMaskValues(e.target.checked)} className="accent-emerald-500" /> Mask values</label>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy JSON</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} spellCheck={false} className="h-56 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <div className="space-y-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs">
          {entries.map(([k, v]) => (
            <div key={k} className="flex justify-between gap-3">
              <span className="text-emerald-600 dark:text-emerald-400">{k}</span>
              <span className="truncate text-zinc-700 dark:text-zinc-300">{maskValues ? "••••••••" : v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
