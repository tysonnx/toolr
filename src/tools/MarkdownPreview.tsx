"use client";
import { useMemo, useState } from "react";
import { Copy, Check, Download } from "lucide-react";
import { escapeHtml, sanitizeHref } from "@/lib/safeHtml";

function renderMarkdown(md: string): string {
  let html = escapeHtml(md);

  html = html.replace(
    /```([\s\S]*?)```/g,
    '<pre class="my-3 overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3 font-mono text-xs text-emerald-700 dark:text-emerald-300"><code>$1</code></pre>'
  );

  html = html.replace(/^### (.+)$/gm, '<h3 class="mt-4 mb-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2 class="mt-5 mb-2 text-lg font-bold text-zinc-900 dark:text-zinc-100">$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1 class="mt-2 mb-3 text-2xl font-bold text-zinc-900 dark:text-zinc-100">$1</h1>');

  html = html.replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-zinc-900 dark:text-zinc-100">$1</strong>');
  html = html.replace(/\*(.+?)\*/g, '<em class="italic">$1</em>');
  html = html.replace(
    /`([^`]+)`/g,
    '<code class="rounded bg-zinc-200 dark:bg-zinc-800 px-1.5 py-0.5 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">$1</code>'
  );

  html = html.replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (_, label: string, url: string) => {
      const safe = escapeHtml(sanitizeHref(url.replaceAll("&amp;", "&")));
      return `<a href="${safe}" target="_blank" rel="noopener noreferrer" class="text-emerald-600 dark:text-emerald-400 underline hover:text-emerald-500">${label}</a>`;
    }
  );

  html = html.replace(/^- (.+)$/gm, '<li class="ml-4 list-disc text-zinc-700 dark:text-zinc-300">$1</li>');
  html = html.replace(/\n{2,}/g, "<br/><br/>");

  return html;
}

const SAMPLE = `# Release Notes
Write **bold**, *italic*, or \`inline code\`.

## Checklist
- Local preview
- Safe link sanitization
- HTML export

\`\`\`ts
console.log("ready");
\`\`\``;

export default function MarkdownPreview() {
  const [md, setMd] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);

  const html = useMemo(() => renderMarkdown(md), [md]);

  const copyHtml = async () => {
    await navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const downloadHtml = () => {
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "document.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end gap-2">
        <button
          onClick={copyHtml}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied HTML" : "Copy HTML"}
        </button>
        <button
          onClick={downloadHtml}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
        >
          <Download className="h-3.5 w-3.5" /> Export .html
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <textarea
          value={md}
          onChange={(e) => setMd(e.target.value)}
          spellCheck={false}
          className="h-96 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
        />
        <div
          className="h-96 overflow-y-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}