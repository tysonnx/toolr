"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CorsHeaderHelper() {
  const [origin, setOrigin] = useState("https://example.com");
  const [methods, setMethods] = useState("GET, POST, OPTIONS");
  const [headers, setHeaders] = useState("Content-Type, Authorization");
  const [creds, setCreds] = useState(false);
  const [copied, setCopied] = useState(false);

  const safeOrigin = creds && origin.trim() === "*" ? "https://your-exact-origin.example" : origin.trim();
  const out = [
    `Access-Control-Allow-Origin: ${safeOrigin}`,
    `Access-Control-Allow-Methods: ${methods}`,
    `Access-Control-Allow-Headers: ${headers}`,
    ...(creds ? ["Access-Control-Allow-Credentials: true"] : []),
    "Vary: Origin",
  ].join("\n");

  const copy = async () => {
    await navigator.clipboard.writeText(out);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/50">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Allowed Origin<input value={origin} onChange={(e) => setOrigin(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Allowed Methods<input value={methods} onChange={(e) => setMethods(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">Allowed Headers<input value={headers} onChange={(e) => setHeaders(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300"><input type="checkbox" checked={creds} onChange={(e) => setCreds(e.target.checked)} /> Allow Credentials (blocks wildcard *)</label>
      </div>
      <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button></div>
        <pre className="font-mono text-xs text-zinc-900 dark:text-zinc-100">{out}</pre>
      </div>
    </div>
  );
}
