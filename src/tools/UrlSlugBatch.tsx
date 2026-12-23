"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function UrlSlugBatch() {
  const [raw, setRaw] = useState("Getting Started Guide\nSecurity Headers & CSP\nResume PDF Compression Tips");
  const [copied, setCopied] = useState(false);

  const slugs = useMemo(
    () =>
      raw
        .split("\n")
        .map((line) =>
          line
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9\s-]/g, "")
            .trim()
            .replace(/[\s-]+/g, "-")
        )
        .filter(Boolean)
        .join("\n"),
    [raw]
  );

  const copy = async () => {
    await navigator.clipboard.writeText(slugs);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Slugs</button></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} className="h-56 rounded-xl border border-zinc-200 bg-white p-4 text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <textarea readOnly value={slugs} className="h-56 rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/50" />
      </div>
    </div>
  );
}
