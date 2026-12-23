"use client";
import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";

export default function ImageTextBanner() {
  const [title, setTitle] = useState("Shipping Faster with Static Tools");
  const [subtitle, setSubtitle] = useState("Notes on browser APIs, performance, and clean UX.");
  const [bg, setBg] = useState("#18181b");
  const [fg, setFg] = useState("#fafafa");
  const [tag, setTag] = useState("ENGINEERING");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1200, 630);
    ctx.strokeStyle = fg;
    ctx.globalAlpha = 0.14;
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 1104, 534);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#10b981";
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.fillText(tag.toUpperCase(), 96, 150);
    ctx.fillStyle = fg;
    ctx.font = "700 64px system-ui, sans-serif";
    const words = title.split(/\s+/);
    let line = "";
    let y = 260;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 1000 && line) {
        ctx.fillText(line, 96, y);
        y += 78;
        line = w;
      } else line = test;
    }
    if (line) ctx.fillText(line, 96, y);
    ctx.globalAlpha = 0.72;
    ctx.font = "400 28px system-ui, sans-serif";
    ctx.fillText(subtitle, 96, 520);
    ctx.globalAlpha = 1;
  }, [title, subtitle, bg, fg, tag]);

  const download = () => {
    canvasRef.current?.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "og-cover-1200x630.png";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-900/50">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={tag} onChange={(e) => setTag(e.target.value)} placeholder="Tag" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <div className="flex gap-2">
          <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-9 flex-1 rounded border border-zinc-200 dark:border-zinc-800" />
          <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-9 flex-1 rounded border border-zinc-200 dark:border-zinc-800" />
        </div>
        <input value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder="Subtitle" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 sm:col-span-2 lg:col-span-4 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      </div>
      <div className="flex justify-end"><button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Export 1200×630 PNG</button></div>
      <canvas ref={canvasRef} width={1200} height={630} className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800" />
    </div>
  );
}
