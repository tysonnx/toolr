"use client";
import { useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

export default function ImageWatermark() {
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("© toolr.pages.dev");
  const [opacity, setOpacity] = useState(0.6);
  const [fontSize, setFontSize] = useState(32);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const apply = () => {
    if (!file) return;
    const img = new Image();
    const srcUrl = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);
      ctx.globalAlpha = opacity;
      ctx.fillStyle = "#ffffff";
      ctx.font = `bold ${fontSize}px sans-serif`;
      ctx.textAlign = "right";
      ctx.fillText(text, canvas.width - 24, canvas.height - 24);
      URL.revokeObjectURL(srcUrl);
      canvas.toBlob((blob) => {
        if (!blob) return;
        if (outUrl) URL.revokeObjectURL(outUrl);
        setOutUrl(URL.createObjectURL(blob));
      }, "image/png");
    };
    img.src = srcUrl;
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {file ? file.name : "Drop an image to add a text watermark"}
        </p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => { setFile(e.target.files?.[0] ?? null); setOutUrl(null); }} />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Watermark text" className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500" />
        <label className="flex flex-col text-[11px] text-zinc-600 dark:text-zinc-400">
          Size: {fontSize}px
          <input type="range" min={12} max={96} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="accent-emerald-500" />
        </label>
        <label className="flex flex-col text-[11px] text-zinc-600 dark:text-zinc-400">
          Opacity: {Math.round(opacity * 100)}%
          <input type="range" min={0.1} max={1} step={0.05} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="accent-emerald-500" />
        </label>
      </div>

      <div className="flex items-center gap-3">
        <button disabled={!file} onClick={apply} className="rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-40">
          Apply Watermark
        </button>
        {outUrl && (
          <a href={outUrl} download={`watermarked-${file?.name || "photo.png"}`} className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
            <Download className="h-3.5 w-3.5" /> Download PNG
          </a>
        )}
      </div>

      {outUrl && (
        <div className="flex justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
          <img src={outUrl} alt="Watermarked" className="max-h-72 object-contain" />
        </div>
      )}
    </div>
  );
}