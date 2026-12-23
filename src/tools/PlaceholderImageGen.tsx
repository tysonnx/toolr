"use client";
import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";

export default function PlaceholderImageGen() {
  const [w, setW] = useState(800);
  const [h, setH] = useState(450);
  const [bg, setBg] = useState("#e4e4e7");
  const [fg, setFg] = useState("#52525b");
  const [label, setLabel] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    c.width = Math.max(16, Math.min(2400, w));
    c.height = Math.max(16, Math.min(2400, h));
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = fg;
    const text = label.trim() || `${c.width} × ${c.height}`;
    const fs = Math.max(12, Math.round(Math.min(c.width, c.height) / 9));
    ctx.font = `600 ${fs}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, c.width / 2, c.height / 2);
  }, [w, h, bg, fg, label]);

  const download = () => {
    canvasRef.current?.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `placeholder-${w}x${h}.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <input type="number" value={w} onChange={(e) => setW(Number(e.target.value))} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input type="number" value={h} onChange={(e) => setH(Number(e.target.value))} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Custom text" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-9 w-full rounded border border-zinc-200 dark:border-zinc-800" />
        <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-9 w-full rounded border border-zinc-200 dark:border-zinc-800" />
      </div>
      <div className="flex justify-end"><button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download PNG</button></div>
      <div className="flex justify-center rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><canvas ref={canvasRef} className="max-h-80 w-auto rounded" /></div>
    </div>
  );
}
