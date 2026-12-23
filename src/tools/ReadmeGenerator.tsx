"use client";
import { useState } from "react";
import { Copy, Check, Download } from "lucide-react";

export default function ReadmeGenerator() {
  const [name, setName] = useState("My Project");
  const [tagline, setTagline] = useState("A fast, modern web utility built with TypeScript.");
  const [install, setInstall] = useState("npm install");
  const [run, setRun] = useState("npm run dev");
  const [license, setLicense] = useState("MIT");
  const [copied, setCopied] = useState(false);

  const md = `# ${name}\n\n${tagline}\n\n## Getting Started\n\n\`\`\`bash\n${install}\n${run}\n\`\`\`\n\n## Features\n- Fast and lightweight\n- Clean responsive UI\n- Zero server overhead\n\n## License\n${license}\n`;

  const download = () => {
    const blob = new Blob([md], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "README.md";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Project Name<input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">License<input value={license} onChange={(e) => setLicense(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">Tagline<input value={tagline} onChange={(e) => setTagline(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Install Command<input value={install} onChange={(e) => setInstall(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Run Command<input value={run} onChange={(e) => setRun(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 font-mono text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex justify-end gap-2">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
        <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download README.md</button>
      </div>
      <textarea readOnly value={md} className="h-64 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
    </div>
  );
}
