"use client";
import { useEffect, useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

export default function SideBySideImages() {
  const [imgA, setImgA] = useState<HTMLImageElement | null>(null);
  const [imgB, setImgB] = useState<HTMLImageElement | null>(null);
  const [dir, setDir] = useState<"h" | "v">("h");
  const [gap, setGap] = useState(12);
  const [bg, setBg] = useState("#09090b");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const refA = useRef<HTMLInputElement>(null);
  const refB = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined, side: "a" | "b") => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      if (side === "a") setImgA(img);
      else setImgB(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgA || !imgB) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    if (dir === "h") {
      const h = Math.max(imgA.height, imgB.height);
      const wA = Math.round((imgA.width / imgA.height) * h);
      const wB = Math.round((imgB.width / imgB.height) * h);
      canvas.width = wA + wB + gap;
      canvas.height = h;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(imgA, 0, 0, wA, h);
      ctx.drawImage(imgB, wA + gap, 0, wB, h);
    } else {
      const w = Math.max(imgA.width, imgB.width);
      const hA = Math.round((imgA.height / imgA.width) * w);
      const hB = Math.round((imgB.height / imgB.width) * w);
      canvas.width = w;
      canvas.height = hA + hB + gap;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(imgA, 0, 0, w, hA);
      ctx.drawImage(imgB, 0, hA + gap, w, hB);
    }
  }, [imgA, imgB, dir, gap, bg]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "side-by-side.png";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          onClick={() => refA.current?.click()}
          className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
        >
          <Upload className="mx-auto mb-2 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">{imgA ? `Image 1 loaded (${imgA.width}×${imgA.height})` : "Upload First Image"}</p>
          <input ref={refA} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0], "a")} />
        </button>
        <button
          onClick={() => refB.current?.click()}
          className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
        >
          <Upload className="mx-auto mb-2 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">{imgB ? `Image 2 loaded (${imgB.width}×${imgB.height})` : "Upload Second Image"}</p>
          <input ref={refB} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0], "b")} />
        </button>
      </div>

      {imgA && imgB && (
        <>
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3">
            <button onClick={() => setDir("h")} className={`rounded-lg px-3 py-1.5 text-xs ${dir === "h" ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
              Horizontal
            </button>
            <button onClick={() => setDir("v")} className={`rounded-lg px-3 py-1.5 text-xs ${dir === "v" ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
              Vertical
            </button>
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              Gap ({gap}px)
              <input type="range" min={0} max={60} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="accent-emerald-500" />
            </label>
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              Gap Color
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-7 w-9 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />
            </label>
            <button onClick={download} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download PNG
            </button>
          </div>
          <div className="flex justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <canvas ref={canvasRef} className="max-h-[28rem] w-auto rounded" />
          </div>
        </>
      )}
    </div>
  );
}
