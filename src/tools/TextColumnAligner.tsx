"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function TextColumnAligner() {
  const [raw, setRaw] = useState("Name,Role,City\nAlex,Engineer,SF\nSam,Designer,NYC\nMaya,PM,London");
  const [copied, setCopied] = useState(false);

  const aligned = useMemo(() => {
    const rows = raw.split("\n").filter((r) => r.trim()).map((r) => r.split(",").map((c) => c.trim()));
    if (rows.length === 0) return "";
    const cols = Math.max(...rows.map((r) => r.length));
    const widths = Array.from({ length: cols }, (_, ci) => Math.max(...rows.map((r) => (r[ci] || "").length)));
    return rows.map((r) => widths.map((w, ci) => (r[ci] || "").padEnd(w, " ")).join("  |  ")).join("\n");
  }, [raw]);

  const copy = async () => {
    await navigator.clipboard.writeText(aligned);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Aligned</button></div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} className="h-56 rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <textarea readOnly value={aligned} className="h-56 rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100" />
      </div>
    </div>
  );
}
