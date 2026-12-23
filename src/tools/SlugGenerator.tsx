"use client";
import { useMemo, useState } from "react";
import { Check } from "lucide-react";

export default function SlugGenerator() {
  const [title, setTitle] = useState("Practical Guide to Browser File Processing");
  const [sep, setSep] = useState<"-" | "_">("-");
  const [copied, setCopied] = useState(false);

  const slug = useMemo(
    () =>
      title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/[\s-]+/g, sep),
    [title, sep]
  );

  const copy = async () => {
    await navigator.clipboard.writeText(slug);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
        />
        <select
          value={sep}
          onChange={(e) => setSep(e.target.value as "-" | "_")}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-3 text-xs text-zinc-900 dark:text-zinc-100 outline-none"
        >
          <option value="-">Hyphen (-)</option>
          <option value="_">Underscore (_)</option>
        </select>
      </div>
      <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 px-4 py-3">
        <code className="truncate font-mono text-sm text-emerald-700 dark:text-emerald-300">{slug || "—"}</code>
        <button
          onClick={copy}
          className="shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : "Copy"}
        </button>
      </div>
    </div>
  );
}