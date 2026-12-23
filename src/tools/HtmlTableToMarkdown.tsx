"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

const SAMPLE = `<table>\n  <tr><th>Tool</th><th>Cost</th></tr>\n  <tr><td>Toolr</td><td>$0</td></tr>\n  <tr><td>Server</td><td>None</td></tr>\n</table>`;

export default function HtmlTableToMarkdown() {
  const [html, setHtml] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const md = useMemo(() => {
    const trMatches = html.match(/<tr[\s\S]*?<\/tr>/gi) || [];
    const matrix = trMatches.map((row) =>
      (row.match(/<t[hd][\s\S]*?<\/t[hd]>/gi) || []).map((cell) =>
        cell.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim()
      )
    ).filter((r) => r.length > 0);
    if (matrix.length === 0) return "";
    const head = `| ${matrix[0].join(" | ")} |`;
    const sep = `| ${matrix[0].map(() => "---").join(" | ")} |`;
    const body = matrix.slice(1).map((r) => `| ${r.join(" | ")} |`).join("\n");
    return [head, sep, body].filter(Boolean).join("\n");
  }, [html]);

  const copy = async () => {
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Markdown</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={html} onChange={(e) => setHtml(e.target.value)} className="h-60 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={md} className="h-60 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
