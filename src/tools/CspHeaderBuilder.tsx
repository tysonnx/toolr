"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CspHeaderBuilder() {
  const [defaultSrc, setDefaultSrc] = useState("'self'");
  const [scriptSrc, setScriptSrc] = useState("'self'");
  const [styleSrc, setStyleSrc] = useState("'self' 'unsafe-inline'");
  const [imgSrc, setImgSrc] = useState("'self' data: blob:");
  const [connectSrc, setConnectSrc] = useState("'self'");
  const [frameAncestors, setFrameAncestors] = useState("'none'");
  const [copied, setCopied] = useState(false);

  const policy = [
    `default-src ${defaultSrc}`,
    `script-src ${scriptSrc}`,
    `style-src ${styleSrc}`,
    `img-src ${imgSrc}`,
    `connect-src ${connectSrc}`,
    `object-src 'none'`,
    `base-uri 'self'`,
    `form-action 'none'`,
    `frame-ancestors ${frameAncestors}`,
  ].join("; ");

  const copy = async () => {
    await navigator.clipboard.writeText(`Content-Security-Policy: ${policy}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/50">
        {[
          ["default-src", defaultSrc, setDefaultSrc],
          ["script-src", scriptSrc, setScriptSrc],
          ["style-src", styleSrc, setStyleSrc],
          ["img-src", imgSrc, setImgSrc],
          ["connect-src", connectSrc, setConnectSrc],
          ["frame-ancestors", frameAncestors, setFrameAncestors],
        ].map(([label, val, set]) => (
          <label key={label as string} className="space-y-1 font-mono text-xs text-zinc-600 dark:text-zinc-400">
            {label as string}
            <input value={val as string} onChange={(e) => (set as (v: string) => void)(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
          </label>
        ))}
      </div>
      <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Header</button></div>
        <code className="block break-all font-mono text-xs text-zinc-900 dark:text-zinc-100">Content-Security-Policy: {policy}</code>
      </div>
    </div>
  );
}
