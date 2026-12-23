"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Trash2, Upload } from "lucide-react";

export default function ImageStripJoiner() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [dir, setDir] = useState<"v" | "h">("v");
  const [gap, setGap] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const add = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((f) => {
      const url = URL.createObjectURL(f);
      const img = new Image();
      img.onload = () => { setImages((prev) => [...prev, img]); URL.revokeObjectURL(url); };
      img.src = url;
    });
  };

  useEffect(() => {
    const c = canvasRef.current;
    if (!c || images.length === 0) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    if (dir === "v") {
      const w = Math.max(...images.map((i) => i.width));
      const hs = images.map((i) => Math.round((i.height / i.width) * w));
      c.width = w;
      c.height = hs.reduce((a, b) => a + b, 0) + gap * (images.length - 1);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      let y = 0;
      images.forEach((img, idx) => { ctx.drawImage(img, 0, y, w, hs[idx]); y += hs[idx] + gap; });
    } else {
      const h = Math.max(...images.map((i) => i.height));
      const ws = images.map((i) => Math.round((i.width / i.height) * h));
      c.width = ws.reduce((a, b) => a + b, 0) + gap * (images.length - 1);
      c.height = h;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, c.width, c.height);
      let x = 0;
      images.forEach((img, idx) => { ctx.drawImage(img, x, 0, ws[idx], h); x += ws[idx] + gap; });
    }
  }, [images, dir, gap]);

  const download = () => {
    canvasRef.current?.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "joined-strip.png";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Add multiple images to stitch into a strip ({images.length} loaded)</p>
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => add(e.target.files)} />
      </div>
      {images.length > 0 && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => setDir("v")} className={`rounded-lg px-3 py-1.5 text-xs ${dir === "v" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>Vertical</button>
            <button onClick={() => setDir("h")} className={`rounded-lg px-3 py-1.5 text-xs ${dir === "h" ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>Horizontal</button>
            <label className="flex items-center gap-2 text-xs text-zinc-500">Gap ({gap}px)<input type="range" min={0} max={40} value={gap} onChange={(e) => setGap(Number(e.target.value))} /></label>
            <button onClick={() => setImages([])} className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"><Trash2 className="h-3.5 w-3.5" /></button>
            <button onClick={download} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download PNG</button>
          </div>
          <div className="flex justify-center overflow-auto rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><canvas ref={canvasRef} className="max-h-96 w-auto rounded" /></div>
        </>
      )}
    </div>
  );
}
