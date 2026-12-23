"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function SqlInsertBuilder() {
  const [table, setTable] = useState("users");
  const [csv, setCsv] = useState("name,email\nAlex,alex@example.com\nSam,sam@example.com");
  const [copied, setCopied] = useState(false);

  const sql = useMemo(() => {
    const safeTable = table.replace(/[^a-zA-Z0-9_]/g, "") || "records";
    const lines = csv.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) return "";
    const cols = lines[0].split(",").map((c) => c.trim().replace(/[^a-zA-Z0-9_]/g, ""));
    return lines
      .slice(1)
      .map((row) => {
        const vals = row.split(",").map((v) => `'${v.trim().replace(/'/g, "''")}'`);
        return `INSERT INTO ${safeTable} (${cols.join(", ")}) VALUES (${vals.join(", ")});`;
      })
      .join("\n");
  }, [table, csv]);

  const copy = async () => {
    await navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={table} onChange={(e) => setTable(e.target.value)} placeholder="Table name" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy SQL</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={csv} onChange={(e) => setCsv(e.target.value)} className="h-52 rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <textarea readOnly value={sql} className="h-52 rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/50" />
      </div>
    </div>
  );
}
