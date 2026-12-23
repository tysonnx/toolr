"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { escapeHtml } from "@/lib/safeHtml";

export default function MetaTagsGenerator() {
  const [title, setTitle] = useState("My Web App");
  const [desc, setDesc] = useState("Fast, minimal browser tools built with TypeScript.");
  const [url, setUrl] = useState("https://example.com");
  const [image, setImage] = useState("https://example.com/og.png");
  const [copied, setCopied] = useState(false);

  const tags = [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(desc)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    `<meta property="og:description" content="${escapeHtml(desc)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(desc)}" />`,
  ].join("\n");

  const copy = async () => {
    await navigator.clipboard.writeText(tags);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/50">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Page title" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="Canonical URL" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950" />
        <input value={image} onChange={(e) => setImage(e.target.value)} placeholder="OG image URL" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950" />
      </div>
      <div className="flex justify-end"><button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">{copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Meta Tags</button></div>
      <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950">{tags}</pre>
    </div>
  );
}
