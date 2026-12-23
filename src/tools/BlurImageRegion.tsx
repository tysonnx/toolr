"use client";
import { useEffect, useRef, useState } from "react";
import { Upload, Download, Undo2, Trash2 } from "lucide-react";

interface BlurRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export default function BlurImageRegion() {
  const [file, setFile] = useState<File | null>(null);
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [rects, setRects] = useState<BlurRect[]>([]);
  const [intensity, setIntensity] = useState(14);
  const [mode, setMode] = useState<"blur" | "black">("blur");
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [currentRect, setCurrentRect] = useState<BlurRect | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadFile = (f: File | undefined) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setImgEl(img);
      setRects([]);
      URL.revokeObjectURL(url);
    };
    img.src = url;
    setFile(f);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgEl) return;
    canvas.width = imgEl.width;
    canvas.height = imgEl.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(imgEl, 0, 0);

    const all = currentRect ? [...rects, currentRect] : rects;
    for (const r of all) {
      const rx = Math.min(r.x, r.x + r.w);
      const ry = Math.min(r.y, r.y + r.h);
      const rw = Math.abs(r.w);
      const rh = Math.abs(r.h);
      if (rw < 2 || rh < 2) continue;
      if (mode === "black") {
        ctx.fillStyle = "#09090b";
        ctx.fillRect(rx, ry, rw, rh);
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.rect(rx, ry, rw, rh);
        ctx.clip();
        ctx.filter = `blur(${intensity}px)`;
        ctx.drawImage(imgEl, 0, 0);
        ctx.restore();
      }
    }
  }, [imgEl, rects, intensity, mode, currentRect]);

  const getCoords = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const box = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - box.left) / box.width) * canvas.width,
      y: ((e.clientY - box.top) / box.height) * canvas.height,
    };
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas || !file) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `redacted-${file.name}`;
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
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{file ? file.name : "Drop a photo to blur or redact regions"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])} />
      </div>

      {imgEl && (
        <>
          <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3">
            <button
              onClick={() => setMode("blur")}
              className={`rounded-lg px-3 py-1.5 text-xs ${mode === "blur" ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}
            >
              Blur
            </button>
            <button
              onClick={() => setMode("black")}
              className={`rounded-lg px-3 py-1.5 text-xs ${mode === "black" ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}
            >
              Blackout
            </button>
            {mode === "blur" && (
              <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                Blur ({intensity}px)
                <input type="range" min={4} max={40} value={intensity} onChange={(e) => setIntensity(Number(e.target.value))} className="accent-emerald-500" />
              </label>
            )}
            <button onClick={() => setRects((r) => r.slice(0, -1))} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              <Undo2 className="h-3.5 w-3.5" /> Undo
            </button>
            <button onClick={() => setRects([])} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
            <button onClick={download} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download
            </button>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400">Click and drag over the image below to add blur/redaction boxes ({rects.length} applied).</p>
          <div className="flex justify-center overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <canvas
              ref={canvasRef}
              className="max-h-[28rem] w-auto cursor-crosshair rounded"
              onMouseDown={(e) => setDragStart(getCoords(e))}
              onMouseMove={(e) => {
                if (!dragStart) return;
                const p = getCoords(e);
                setCurrentRect({ x: dragStart.x, y: dragStart.y, w: p.x - dragStart.x, h: p.y - dragStart.y });
              }}
              onMouseUp={() => {
                if (currentRect && Math.abs(currentRect.w) > 2 && Math.abs(currentRect.h) > 2) {
                  setRects((r) => [...r, currentRect]);
                }
                setDragStart(null);
                setCurrentRect(null);
              }}
              onMouseLeave={() => {
                setDragStart(null);
                setCurrentRect(null);
              }}
            />
          </div>
        </>
      )}
    </div>
  );
}
