"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CurlToFetch() {
  const [curl, setCurl] = useState(`curl -X POST https://api.example.com/items -H "Content-Type: application/json" -d '{"name":"toolr"}'`);
  const [copied, setCopied] = useState(false);

  const code = useMemo(() => {
    const urlMatch = curl.match(/https?:\/\/[^\s'"]+/);
    const url = urlMatch ? urlMatch[0] : "https://api.example.com";
    const methodMatch = curl.match(/-X\s+([A-Z]+)/i);
    const method = methodMatch ? methodMatch[1].toUpperCase() : /-d\s|--data/.test(curl) ? "POST" : "GET";
    const headers: Record<string, string> = {};
    const hRegex = /-H\s+["']([^"']+)["']/g;
    let m: RegExpExecArray | null;
    while ((m = hRegex.exec(curl))) {
      const idx = m[1].indexOf(":");
      if (idx > 0) headers[m[1].slice(0, idx).trim()] = m[1].slice(idx + 1).trim();
    }
    const bodyMatch = curl.match(/(?:-d|--data(?:-raw)?)\s+["']([\s\S]*?)["']/);
    const opts: string[] = [`  method: "${method}"`];
    if (Object.keys(headers).length) opts.push(`  headers: ${JSON.stringify(headers, null, 2).replace(/\n/g, "\n  ")}`);
    if (bodyMatch) opts.push(`  body: ${JSON.stringify(bodyMatch[1])}`);
    return `const res = await fetch(${JSON.stringify(url)}, {\n${opts.join(",\n")}\n});\nconst data = await res.json();`;
  }, [curl]);

  const copy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy fetch()</button></div>
      <textarea value={curl} onChange={(e) => setCurl(e.target.value)} spellCheck={false} className="h-32 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100">{code}</pre>
    </div>
  );
}
