"use client";
import { useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

export default function CircleCrop() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [size, setSize] = useState(512);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [borderWidth, setBorderWidth] = useState(0);
  const [borderColor, setBorderColor] = useState("#10b981");
  const inputRef = useRef<HTMLInputElement>(null);

  const loadFile = (f: File | undefined) => {
    if (!f) return;
    if (preview) URL.revokeObjectURL(preview);
    setFile(f);
    setPreview(URL.createObjectURL(f));
    setOffsetX(0);
    setOffsetY(0);
    setZoom(1);
  };

  const download = () => {
    if (!preview || !file) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      const r = size / 2 - borderWidth / 2;
      ctx.save();
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, Math.max(1, r), 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const scale = Math.max(size / img.width, size / img.height) * zoom;
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = (size - dw) / 2 + (offsetX / 100) * size;
      const dy = (size - dh) / 2 + (offsetY / 100) * size;
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();

      if (borderWidth > 0) {
        ctx.beginPath();
        ctx.arc(size / 2, size / 2, Math.max(1, r), 0, Math.PI * 2);
        ctx.strokeStyle = borderColor;
        ctx.lineWidth = borderWidth;
        ctx.stroke();
      }

      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `circle-${file.name.replace(/\.[^.]+$/, "")}.png`;
        a.click();
        URL.revokeObjectURL(url);
      }, "image/png");
    };
    img.src = preview;
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{file ? file.name : "Drop an image or click to browse"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])} />
      </div>

      {preview && (
        <>
          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-3">
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Output Size ({size}px)
              <input type="range" min={128} max={1024} step={64} value={size} onChange={(e) => setSize(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Zoom ({zoom.toFixed(2)}x)
              <input type="range" min={1} max={3} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Horizontal ({offsetX}%)
              <input type="range" min={-50} max={50} value={offsetX} onChange={(e) => setOffsetX(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Vertical ({offsetY}%)
              <input type="range" min={-50} max={50} value={offsetY} onChange={(e) => setOffsetY(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Ring Width ({borderWidth}px)
              <input type="range" min={0} max={24} value={borderWidth} onChange={(e) => setBorderWidth(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="flex flex-col gap-1 text-xs text-zinc-600 dark:text-zinc-400">
              Ring Color
              <input type="color" value={borderColor} onChange={(e) => setBorderColor(e.target.value)} className="h-7 w-full cursor-pointer rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />
            </label>
          </div>

          <div className="flex justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-8">
            <div
              className="relative h-64 w-64 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-900"
              style={{ boxShadow: borderWidth ? `inset 0 0 0 ${Math.round(borderWidth / 2)}px ${borderColor}` : undefined }}
            >
              <img
                src={preview}
                alt="Circle preview"
                className="h-full w-full object-cover"
                style={{
                  transform: `translate(${offsetX}%, ${offsetY}%) scale(${zoom})`,
                }}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download Transparent PNG
            </button>
          </div>
        </>
      )}
    </div>
  );
}
