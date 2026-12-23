"use client";
import { useMemo, useState } from "react";
import { Copy, Check, Download } from "lucide-react";

const SAMPLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">
  <!-- Toolr logo sample -->
  <rect x="10" y="10" width="100" height="100" rx="22" fill="#09090b" stroke="#10b981" stroke-width="4" />
  <circle cx="60" cy="60" r="24" fill="#10b981" />
</svg>`;

export default function SvgOptimizer() {
  const [svg, setSvg] = useState(SAMPLE_SVG);
  const [stripComments, setStripComments] = useState(true);
  const [collapseSpace, setCollapseSpace] = useState(true);
  const [stripMeta, setStripMeta] = useState(true);
  const [stripScripts, setStripScripts] = useState(true);
  const [copied, setCopied] = useState(false);

  const optimized = useMemo(() => {
    let out = svg;
    if (stripScripts) {
      out = out.replace(/<script[\s\S]*?<\/script>/gi, "");
      out = out.replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
      out = out.replace(/href\s*=\s*(?:"\s*javascript:[^"]*"|'\s*javascript:[^']*')/gi, 'href="#"');
    }
    if (stripComments) out = out.replace(/<!--[\s\S]*?-->/g, "");
    if (stripMeta) {
      out = out.replace(/<\?xml[\s\S]*?\?>/gi, "");
      out = out.replace(/<metadata[\s\S]*?<\/metadata>/gi, "");
      out = out.replace(/\s(data-name|inkscape:\w+|sodipodi:\w+)="[^"]*"/gi, "");
    }
    if (collapseSpace) {
      out = out.replace(/\r?\n|\t/g, " ");
      out = out.replace(/>\s+</g, "><");
      out = out.replace(/\s{2,}/g, " ");
      out = out.trim();
    }
    return out;
  }, [svg, stripComments, collapseSpace, stripMeta, stripScripts]);

  const origBytes = new Blob([svg]).size;
  const optBytes = new Blob([optimized]).size;
  const savedPct = origBytes > 0 ? Math.max(0, Math.round(((origBytes - optBytes) / origBytes) * 100)) : 0;

  const dataUrl = useMemo(() => {
    try {
      return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(optimized)}`;
    } catch {
      return "";
    }
  }, [optimized]);

  const download = () => {
    const blob = new Blob([optimized], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "optimized.svg";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copy = async () => {
    await navigator.clipboard.writeText(optimized);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3 text-xs text-zinc-700 dark:text-zinc-300">
        <label className="flex items-center gap-1.5">
          <input type="checkbox" checked={stripComments} onChange={(e) => setStripComments(e.target.checked)} className="accent-emerald-500" />
          Strip comments
        </label>
        <label className="flex items-center gap-1.5">
          <input type="checkbox" checked={stripMeta} onChange={(e) => setStripMeta(e.target.checked)} className="accent-emerald-500" />
          Strip XML/metadata
        </label>
        <label className="flex items-center gap-1.5">
          <input type="checkbox" checked={stripScripts} onChange={(e) => setStripScripts(e.target.checked)} className="accent-emerald-500" />
          Strip scripts/handlers
        </label>
        <label className="flex items-center gap-1.5">
          <input type="checkbox" checked={collapseSpace} onChange={(e) => setCollapseSpace(e.target.checked)} className="accent-emerald-500" />
          Minify whitespace
        </label>
        <span className="ml-auto font-mono text-emerald-600 dark:text-emerald-400">
          {origBytes}B → {optBytes}B ({savedPct}% smaller)
        </span>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <textarea
          value={svg}
          onChange={(e) => setSvg(e.target.value)}
          spellCheck={false}
          className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
        />
        <div className="flex flex-col items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
          {dataUrl ? <img src={dataUrl} alt="SVG Preview" className="max-h-52 max-w-full" /> : <span className="text-xs text-zinc-500">No SVG</span>}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Optimized SVG
        </button>
        <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
          <Download className="h-3.5 w-3.5" /> Download .svg
        </button>
      </div>

      <textarea
        readOnly
        value={optimized}
        className="h-32 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-[11px] text-emerald-700 dark:text-emerald-300"
      />
    </div>
  );
}
