"use client";
import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

export default function RemoveEmptyLines() {
  const [text, setText] = useState("Line   one   \n\n\n\n  Line\t\ttwo  \n\nLine three   ");
  const [dropEmpty, setDropEmpty] = useState(true);
  const [collapseSpaces, setCollapseSpaces] = useState(true);
  const [trimLines, setTrimLines] = useState(true);
  const [copied, setCopied] = useState(false);

  const cleaned = useMemo(() => {
    let lines = text.split(/\r?\n/);
    if (collapseSpaces) lines = lines.map((l) => l.replace(/[ \t]+/g, " "));
    if (trimLines) lines = lines.map((l) => l.trim());
    if (dropEmpty) lines = lines.filter(Boolean);
    return lines.join("\n");
  }, [text, dropEmpty, collapseSpaces, trimLines]);

  const copy = async () => {
    await navigator.clipboard.writeText(cleaned);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={dropEmpty} onChange={(e) => setDropEmpty(e.target.checked)} /> Drop empty lines</label>
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={collapseSpaces} onChange={(e) => setCollapseSpaces(e.target.checked)} /> Collapse spaces/tabs</label>
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={trimLines} onChange={(e) => setTrimLines(e.target.checked)} /> Trim lines</label>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-60 rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <textarea readOnly value={cleaned} className="h-60 rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100" />
      </div>
    </div>
  );
}
