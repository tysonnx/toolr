"use client";
import { useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

export default function PhotoAdjustments() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [grayscale, setGrayscale] = useState(0);
  const [blur, setBlur] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const filter = `brightness(${brightness}%) contrast(${contrast}%) grayscale(${grayscale}%) blur(${blur}px)`;

  const loadFile = (f: File | undefined) => {
    if (!f) return;
    if (preview) URL.revokeObjectURL(preview);
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const download = () => {
    if (!preview || !file) return;
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.filter = filter;
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `adjusted-${file.name}`;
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
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{file ? file.name : "Drop a photo to adjust brightness, contrast, B&W, or blur"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])} />
      </div>

      {preview && (
        <div className="grid gap-6 md:grid-cols-3">
          <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-xs text-zinc-600 dark:text-zinc-400">
            <label className="block">Brightness: {brightness}%<input type="range" min={20} max={200} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} className="mt-1 w-full accent-emerald-500" /></label>
            <label className="block">Contrast: {contrast}%<input type="range" min={20} max={200} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} className="mt-1 w-full accent-emerald-500" /></label>
            <label className="block">Grayscale (B&W): {grayscale}%<input type="range" min={0} max={100} value={grayscale} onChange={(e) => setGrayscale(Number(e.target.value))} className="mt-1 w-full accent-emerald-500" /></label>
            <label className="block">Blur: {blur}px<input type="range" min={0} max={20} value={blur} onChange={(e) => setBlur(Number(e.target.value))} className="mt-1 w-full accent-emerald-500" /></label>
            <button onClick={download} className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2 font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download PNG
            </button>
          </div>
          <div className="md:col-span-2 flex items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <img src={preview} alt="Preview" style={{ filter }} className="max-h-72 object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}