"use client";
import { useEffect, useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

const PRESETS = [
  { id: "us", label: "US Passport (2×2 in / 600×600px)", w: 600, h: 600 },
  { id: "in", label: "India/EU/UK (35×45 mm / 413×531px)", w: 413, h: 531 },
  { id: "ca", label: "Canada (50×70 mm / 591×827px)", w: 591, h: 827 },
  { id: "id", label: "ID Card (30×40 mm / 354×472px)", w: 354, h: 472 },
];

export default function PassportPhotoMaker() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [preset, setPreset] = useState(PRESETS[1]);
  const [zoom, setZoom] = useState(1);
  const [bg, setBg] = useState("#ffffff");
  const [sheet, setSheet] = useState(true);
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
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawSingle = (ox: number, oy: number) => {
      ctx.save();
      ctx.beginPath();
      ctx.rect(ox, oy, preset.w, preset.h);
      ctx.clip();
      ctx.fillStyle = bg;
      ctx.fillRect(ox, oy, preset.w, preset.h);
      const scale = Math.max(preset.w / imgEl.width, preset.h / imgEl.height) * zoom;
      const dw = imgEl.width * scale;
      const dh = imgEl.height * scale;
      ctx.drawImage(imgEl, ox + (preset.w - dw) / 2, oy + (preset.h - dh) / 2, dw, dh);
      ctx.restore();
      ctx.strokeStyle = "#d4d4d8";
      ctx.lineWidth = 2;
      ctx.strokeRect(ox, oy, preset.w, preset.h);
    };

    if (sheet) {
      const cols = 3;
      const rows = 2;
      const pad = 24;
      canvas.width = cols * preset.w + (cols + 1) * pad;
      canvas.height = rows * preset.h + (rows + 1) * pad;
      ctx.fillStyle = "#f4f4f5";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          drawSingle(pad + c * (preset.w + pad), pad + r * (preset.h + pad));
        }
      }
    } else {
      canvas.width = preset.w;
      canvas.height = preset.h;
      drawSingle(0, 0);
    }
  }, [imgEl, preset, zoom, bg, sheet]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `passport-${preset.id}${sheet ? "-sheet" : ""}.jpg`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/jpeg", 0.95);
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{imgEl ? "Photo loaded — click to replace" : "Upload portrait photo"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {imgEl && (
        <>
          <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Size Preset
              <select
                value={preset.id}
                onChange={(e) => setPreset(PRESETS.find((p) => p.id === e.target.value) || PRESETS[0])}
                className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100"
              >
                {PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>{p.label}</option>
                ))}
              </select>
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Zoom ({zoom.toFixed(2)}x)
              <input type="range" min={1} max={2.5} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="flex flex-col gap-1 text-xs text-zinc-600 dark:text-zinc-400">
              Background Fill
              <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-7 w-full rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />
            </label>
            <label className="flex items-center gap-2 self-end pb-1 text-xs text-zinc-700 dark:text-zinc-300">
              <input type="checkbox" checked={sheet} onChange={(e) => setSheet(e.target.checked)} className="accent-emerald-500" />
              Export 3×2 print sheet
            </label>
          </div>
          <div className="flex justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <canvas ref={canvasRef} className="max-h-[26rem] w-auto rounded" />
          </div>
          <div className="flex justify-end">
            <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download Passport JPG
            </button>
          </div>
        </>
      )}
    </div>
  );
}
