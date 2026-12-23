"use client";
import { useState } from "react";
import { Check, Copy, Download } from "lucide-react";

export default function RobotsTxtGenerator() {
  const [allowAll, setAllowAll] = useState(true);
  const [disallow, setDisallow] = useState("/admin/\n/private/");
  const [sitemap, setSitemap] = useState("https://example.com/sitemap.xml");
  const [copied, setCopied] = useState(false);

  const lines = [
    "User-agent: *",
    allowAll ? "Allow: /" : "Disallow: /",
    ...disallow.split("\n").map((d) => d.trim()).filter(Boolean).map((d) => `Disallow: ${d}`),
    ...(sitemap.trim() ? ["", `Sitemap: ${sitemap.trim()}`] : []),
  ].join("\n");

  const copy = async () => {
    await navigator.clipboard.writeText(lines);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const download = () => {
    const url = URL.createObjectURL(new Blob([lines], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "robots.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
        <label className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300"><input type="checkbox" checked={allowAll} onChange={(e) => setAllowAll(e.target.checked)} /> Allow crawling by default</label>
        <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Disallow Paths (one per line)<textarea value={disallow} onChange={(e) => setDisallow(e.target.value)} className="h-20 w-full rounded-lg border border-zinc-200 bg-white p-2.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Sitemap URL<input value={sitemap} onChange={(e) => setSitemap(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" /></label>
      </div>
      <div className="flex justify-end gap-2">
        <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">{copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
        <button onClick={download} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download robots.txt</button>
      </div>
      <pre className="rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950">{lines}</pre>
    </div>
  );
}
