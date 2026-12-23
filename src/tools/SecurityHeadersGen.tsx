"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

const HEADERS: [string, string][] = [
  ["X-Content-Type-Options", "nosniff"],
  ["X-Frame-Options", "DENY"],
  ["Referrer-Policy", "no-referrer"],
  ["Strict-Transport-Security", "max-age=63072000; includeSubDomains; preload"],
  ["Cross-Origin-Opener-Policy", "same-origin"],
  ["Permissions-Policy", "camera=(), geolocation=(), payment=()"],
];

export default function SecurityHeadersGen() {
  const [target, setTarget] = useState<"netlify" | "nginx" | "vercel">("netlify");
  const [copied, setCopied] = useState(false);

  const output =
    target === "netlify"
      ? `/*\n${HEADERS.map(([k, v]) => `  ${k}: ${v}`).join("\n")}`
      : target === "nginx"
      ? HEADERS.map(([k, v]) => `add_header ${k} "${v}" always;`).join("\n")
      : JSON.stringify({ headers: [{ source: "/(.*)", headers: HEADERS.map(([key, value]) => ({ key, value })) }] }, null, 2);

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ["netlify", "Cloudflare / Netlify (_headers)"],
            ["nginx", "Nginx"],
            ["vercel", "vercel.json"],
          ] as const
        ).map(([k, label]) => (
          <button key={k} onClick={() => setTarget(k)} className={`rounded-lg px-3 py-1.5 text-xs ${target === k ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>{label}</button>
        ))}
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Config</button>
      </div>
      <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">{output}</pre>
    </div>
  );
}
