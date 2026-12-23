"use client";
import { useEffect, useRef, useState } from "react";
import { Upload, Download, Trash2 } from "lucide-react";

export default function PhotoCollageMaker() {
  const [images, setImages] = useState<{ name: string; el: HTMLImageElement }[]>([]);
  const [cols, setCols] = useState(2);
  const [gap, setGap] = useState(12);
  const [bg, setBg] = useState("#09090b");
  const [cellSize, setCellSize] = useState(400);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((f) => {
      const url = URL.createObjectURL(f);
      const img = new Image();
      img.onload = () => {
        setImages((prev) => [...prev, { name: f.name, el: img }]);
        URL.revokeObjectURL(url);
      };
      img.src = url;
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || images.length === 0) return;
    const rows = Math.ceil(images.length / cols);
    canvas.width = cols * cellSize + (cols + 1) * gap;
    canvas.height = rows * cellSize + (rows + 1) * gap;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    images.forEach((item, idx) => {
      const r = Math.floor(idx / cols);
      const c = idx % cols;
      const dx = gap + c * (cellSize + gap);
      const dy = gap + r * (cellSize + gap);
      const scale = Math.max(cellSize / item.el.width, cellSize / item.el.height);
      const sw = cellSize / scale;
      const sh = cellSize / scale;
      const sx = (item.el.width - sw) / 2;
      const sy = (item.el.height - sh) / 2;
      ctx.drawImage(item.el, sx, sy, sw, sh, dx, dy, cellSize, cellSize);
    });
  }, [images, cols, gap, bg, cellSize]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "toolr-collage.png";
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
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Select multiple photos to build a collage ({images.length} added)</p>
        <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => addFiles(e.target.files)} />
      </div>

      {images.length > 0 && (
        <>
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-4">
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Columns ({cols})
              <input type="range" min={1} max={5} value={cols} onChange={(e) => setCols(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Gap ({gap}px)
              <input type="range" min={0} max={40} value={gap} onChange={(e) => setGap(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Cell ({cellSize}px)
              <input type="range" min={200} max={800} step={50} value={cellSize} onChange={(e) => setCellSize(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="flex flex-col gap-1 text-xs text-zinc-600 dark:text-zinc-400">
              Background
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-7 w-full rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />
            </label>
          </div>

          <div className="flex justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <canvas ref={canvasRef} className="max-h-[28rem] w-auto rounded" />
          </div>

          <div className="flex items-center justify-between">
            <button onClick={() => setImages([])} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              <Trash2 className="h-3.5 w-3.5" /> Clear All
            </button>
            <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download Collage
            </button>
          </div>
        </>
      )}
    </div>
  );
}
