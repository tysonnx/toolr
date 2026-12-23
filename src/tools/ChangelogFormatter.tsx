"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function ChangelogFormatter() {
  const [version, setVersion] = useState("1.4.0");
  const [date, setDate] = useState("2026-12-23");
  const [added, setAdded] = useState("System light/dark theme\nResume builder templates");
  const [fixed, setFixed] = useState("Sanitized Markdown link protocols\nFixed manifest path");
  const [copied, setCopied] = useState(false);

  const section = (title: string, raw: string) => {
    const items = raw.split("\n").map((s) => s.trim()).filter(Boolean);
    return items.length ? `### ${title}\n${items.map((i) => `- ${i}`).join("\n")}` : "";
  };

  const md = [`## [${version}] - ${date}`, section("Added", added), section("Fixed", fixed)].filter(Boolean).join("\n\n");

  const copy = async () => {
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/50">
        <input value={version} onChange={(e) => setVersion(e.target.value)} placeholder="Version" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <textarea value={added} onChange={(e) => setAdded(e.target.value)} placeholder="Added items..." className="h-24 rounded-lg border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <textarea value={fixed} onChange={(e) => setFixed(e.target.value)} placeholder="Fixed items..." className="h-24 rounded-lg border border-zinc-200 bg-white p-2.5 text-xs dark:border-zinc-800 dark:bg-zinc-950" />
      </div>
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Entry</button></div>
      <pre className="rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950">{md}</pre>
    </div>
  );
}
