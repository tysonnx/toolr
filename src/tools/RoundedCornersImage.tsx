"use client";
import { useEffect, useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

export default function RoundedCornersImage() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [radius, setRadius] = useState(48);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setImgEl(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgEl) return;
    canvas.width = imgEl.width;
    canvas.height = imgEl.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const maxR = Math.min(canvas.width, canvas.height) / 2;
    const r = Math.min(radius * (maxR / 200), maxR);
    ctx.beginPath();
    ctx.roundRect(0, 0, canvas.width, canvas.height, r);
    ctx.clip();
    ctx.drawImage(imgEl, 0, 0);
  }, [imgEl, radius]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "rounded.png";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{imgEl ? "Image loaded — click to replace" : "Upload an image to round its corners"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {imgEl && (
        <>
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
            <label className="flex flex-1 items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
              Corner Roundness ({radius}%)
              <input type="range" min={0} max={200} value={radius} onChange={(e) => setRadius(Number(e.target.value))} className="w-56 accent-emerald-500" />
            </label>
            <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download PNG
            </button>
          </div>
          <div className="flex justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-[repeating-conic-gradient(#e4e4e7_0%_25%,#ffffff_0%_50%)] dark:bg-[repeating-conic-gradient(#27272a_0%_25%,#18181b_0%_50%)] bg-[length:20px_20px] p-6">
            <canvas ref={canvasRef} className="max-h-96 w-auto" />
          </div>
        </>
      )}
    </div>
  );
}
