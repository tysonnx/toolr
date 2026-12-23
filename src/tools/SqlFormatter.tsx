"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

const KEYWORDS = ["SELECT", "FROM", "WHERE", "AND", "OR", "JOIN", "LEFT JOIN", "INNER JOIN", "RIGHT JOIN", "ON", "GROUP BY", "ORDER BY", "HAVING", "LIMIT", "OFFSET", "INSERT INTO", "VALUES", "UPDATE", "SET", "DELETE FROM"];

export default function SqlFormatter() {
  const [sql, setSql] = useState("select id, name, email from users left join orders on users.id = orders.user_id where active = 1 and total > 100 order by created_at desc limit 25;");
  const [copied, setCopied] = useState(false);

  const format = () => {
    let out = sql.replace(/\s+/g, " ").trim();
    for (const kw of KEYWORDS) {
      out = out.replace(new RegExp(`\\b${kw}\\b`, "gi"), `\n${kw}`);
    }
    out = out.replace(/,\s*/g, ",\n  ").replace(/^\n+/, "");
    setSql(out);
  };

  const minify = () => setSql(sql.replace(/\s+/g, " ").trim());

  const copy = async () => {
    await navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={format} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">Format SQL</button>
        <button onClick={minify} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-4 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">Minify</button>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <textarea value={sql} onChange={(e) => setSql(e.target.value)} spellCheck={false} className="h-72 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
    </div>
  );
}
