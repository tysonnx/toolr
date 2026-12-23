"use client";
import { useState } from "react";
import { Download } from "lucide-react";

const SAMPLE = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><rect width="240" height="240" rx="48" fill="#18181b"/><circle cx="120" cy="120" r="56" fill="#10b981"/></svg>`;

export default function SvgToPngConverter() {
  const [svg, setSvg] = useState(SAMPLE);
  const [scale, setScale] = useState(2);
  const [error, setError] = useState<string | null>(null);

  const downloadPng = () => {
    setError(null);
    const sanitized = svg
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
    const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(sanitized)}`;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = Math.max(1, img.width * scale);
      c.height = Math.max(1, img.height * scale);
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, c.width, c.height);
      c.toBlob((blob) => {
        if (!blob) return;
        const out = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = out;
        a.download = `svg-${scale}x.png`;
        a.click();
        URL.revokeObjectURL(out);
      }, "image/png");
    };
    img.onerror = () => setError("Invalid SVG markup. Make sure width/height or viewBox is set.");
    img.src = url;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {[1, 2, 4].map((s) => (
          <button key={s} onClick={() => setScale(s)} className={`rounded-lg px-3 py-1.5 text-xs ${scale === s ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>{s}× Scale</button>
        ))}
        <button onClick={downloadPng} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Export PNG</button>
      </div>
      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
      <textarea value={svg} onChange={(e) => setSvg(e.target.value)} spellCheck={false} className="h-64 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
    </div>
  );
}
