"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Upload } from "lucide-react";

const FILTERS = [
  ["none", "Original"],
  ["sepia(100%)", "Sepia"],
  ["grayscale(100%) contrast(120%)", "Noir B&W"],
  ["invert(100%)", "Invert"],
  ["hue-rotate(180deg) saturate(140%)", "Cool Shift"],
  ["contrast(115%) saturate(135%) sepia(20%)", "Warm Film"],
] as const;

export default function ImageSepiaTint() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [filter, setFilter] = useState<string>("sepia(100%)");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => { setImgEl(img); URL.revokeObjectURL(url); };
    img.src = url;
  };

  useEffect(() => {
    const c = canvasRef.current;
    if (!c || !imgEl) return;
    c.width = imgEl.width;
    c.height = imgEl.height;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    ctx.filter = filter;
    ctx.drawImage(imgEl, 0, 0);
  }, [imgEl, filter]);

  const download = () => {
    canvasRef.current?.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "filtered.png";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{imgEl ? "Replace image" : "Select an image to apply color presets"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      {imgEl && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map(([val, label]) => (
              <button key={label} onClick={() => setFilter(val)} className={`rounded-lg px-3 py-1.5 text-xs ${filter === val ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>{label}</button>
            ))}
            <button onClick={download} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download PNG</button>
          </div>
          <div className="flex justify-center rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <canvas ref={canvasRef} className="max-h-96 w-auto rounded" />
          </div>
        </>
      )}
    </div>
  );
}
