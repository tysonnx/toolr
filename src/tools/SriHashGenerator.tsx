"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function SriHashGenerator() {
  const [content, setContent] = useState("console.log('hello');");
  const [algo, setAlgo] = useState<"SHA-384" | "SHA-256" | "SHA-512">("SHA-384");
  const [integrity, setIntegrity] = useState("");
  const [copied, setCopied] = useState(false);

  const compute = async () => {
    const digest = await crypto.subtle.digest(algo, new TextEncoder().encode(content));
    const bytes = new Uint8Array(digest);
    let bin = "";
    bytes.forEach((b) => (bin += String.fromCharCode(b)));
    const prefix = algo.toLowerCase().replace("-", "");
    setIntegrity(`${prefix}-${btoa(bin)}`);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(integrity);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <select value={algo} onChange={(e) => setAlgo(e.target.value as typeof algo)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950">
          <option value="SHA-384">SHA-384 (recommended)</option>
          <option value="SHA-256">SHA-256</option>
          <option value="SHA-512">SHA-512</option>
        </select>
        <button onClick={compute} className="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">Compute SRI Hash</button>
      </div>
      <textarea value={content} onChange={(e) => setContent(e.target.value)} spellCheck={false} className="h-44 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
      {integrity && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
          <code className="break-all font-mono text-xs text-zinc-900 dark:text-zinc-100">integrity=&quot;{integrity}&quot; crossorigin=&quot;anonymous&quot;</code>
          <button onClick={copy} className="shrink-0 text-xs">{copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4 text-zinc-500" />}</button>
        </div>
      )}
    </div>
  );
}
