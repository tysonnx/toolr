"use client";
import { useEffect, useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

export default function ImageBorderAdder() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [thickness, setThickness] = useState(24);
  const [color, setColor] = useState("#ffffff");
  const [innerLine, setInnerLine] = useState(false);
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
    const t = Math.max(0, thickness);
    canvas.width = imgEl.width + t * 2;
    canvas.height = imgEl.height + t * 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imgEl, t, t);
    if (innerLine) {
      ctx.strokeStyle = "rgba(0,0,0,0.18)";
      ctx.lineWidth = 2;
      ctx.strokeRect(t, t, imgEl.width, imgEl.height);
    }
  }, [imgEl, thickness, color, innerLine]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "framed-image.png";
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
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{imgEl ? "Image loaded — click to replace" : "Upload an image to add a border or frame"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {imgEl && (
        <>
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              Border ({thickness}px)
              <input type="range" min={0} max={160} value={thickness} onChange={(e) => setThickness(Number(e.target.value))} className="accent-emerald-500" />
            </label>
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              Color
              <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-7 w-9 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />
            </label>
            <label className="flex items-center gap-1.5 text-xs text-zinc-700 dark:text-zinc-300">
              <input type="checkbox" checked={innerLine} onChange={(e) => setInnerLine(e.target.checked)} className="accent-emerald-500" />
              Subtle inner line
            </label>
            <button onClick={download} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download PNG
            </button>
          </div>
          <div className="flex justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
            <canvas ref={canvasRef} className="max-h-96 w-auto" />
          </div>
        </>
      )}
    </div>
  );
}
