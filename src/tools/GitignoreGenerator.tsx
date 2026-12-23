"use client";
import { useState } from "react";
import { Copy, Check, Download } from "lucide-react";

const BLOCKS: Record<string, string> = {
  Node: "node_modules/\nnpm-debug.log*\n.pnpm-store/\ndist/",
  NextJS: ".next/\nout/\nnext-env.d.ts",
  Env: ".env\n.env.local\n.env.*.local",
  Python: "__pycache__/\n*.py[cod]\n.venv/\nvenv/",
  Rust: "target/\n**/*.rs.bk",
  Go: "bin/\n*.exe\n*.test",
  macOS: ".DS_Store\n.AppleDouble",
  Windows: "Thumbs.db\ndesktop.ini",
  VSCode: ".vscode/*\n!.vscode/extensions.json",
};

export default function GitignoreGenerator() {
  const [selected, setSelected] = useState<string[]>(["Node", "NextJS", "Env", "macOS", "Windows"]);
  const [copied, setCopied] = useState(false);

  const toggle = (k: string) => setSelected((prev) => (prev.includes(k) ? prev.filter((x) => x !== k) : [...prev, k]));
  const output = selected.map((k) => `# ${k}\n${BLOCKS[k]}`).join("\n\n");

  const download = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = ".gitignore";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(BLOCKS).map((k) => (
          <button key={k} onClick={() => toggle(k)} className={`rounded-lg px-3 py-1.5 text-xs ${selected.includes(k) ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
            {k}
          </button>
        ))}
      </div>
      <div className="flex justify-end gap-2">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
        <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download .gitignore</button>
      </div>
      <textarea readOnly value={output} className="h-72 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
    </div>
  );
}
