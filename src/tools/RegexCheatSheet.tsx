"use client";
import { useState } from "react";
import { Check } from "lucide-react";

const PATTERNS = [
  ["Email Address", "^[\\w.-]+@[\\w.-]+\\.\\w{2,}$"],
  ["HTTP/HTTPS URL", "https?:\\/\\/[^\\s]+"],
  ["IPv4 Address", "^(?:(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)$"],
  ["Hex Color", "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$"],
  ["Slug (kebab-case)", "^[a-z0-9]+(?:-[a-z0-9]+)*$"],
  ["Date (YYYY-MM-DD)", "^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$"],
  ["Strong Password (8+)", "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,}$"],
  ["UUID v4", "^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$"],
];

export default function RegexCheatSheet() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (p: string) => {
    await navigator.clipboard.writeText(p);
    setCopied(p);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {PATTERNS.map(([label, pat]) => (
        <button key={label} onClick={() => copy(pat)} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-left hover:border-emerald-500/50">
          <div className="flex items-center justify-between text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            <span>{label}</span>
            {copied === pat && <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400"><Check className="h-3 w-3" /> Copied</span>}
          </div>
          <code className="mt-2 block font-mono text-[11px] text-emerald-700 dark:text-emerald-300 break-all">{pat}</code>
        </button>
      ))}
    </div>
  );
}
