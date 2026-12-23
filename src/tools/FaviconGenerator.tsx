"use client";
import { useRef, useState } from "react";
import JSZip from "jszip";
import { Upload, Download } from "lucide-react";

const SIZES = [16, 32, 48, 64, 180, 192, 512];

export default function FaviconGenerator() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [radiusPct, setRadiusPct] = useState(18);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined) => {
    if (!f) return;
    if (preview) URL.revokeObjectURL(preview);
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => setImgEl(img);
    img.src = url;
    setPreview(url);
  };

  const renderSize = (size: number): Promise<Blob | null> =>
    new Promise((resolve) => {
      if (!imgEl) return resolve(null);
      const canvas = document.createElement("canvas");
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(null);
      const r = (radiusPct / 100) * size;
      ctx.beginPath();
      ctx.roundRect(0, 0, size, size, r);
      ctx.clip();
      const scale = Math.max(size / imgEl.width, size / imgEl.height);
      const dw = imgEl.width * scale;
      const dh = imgEl.height * scale;
      ctx.drawImage(imgEl, (size - dw) / 2, (size - dh) / 2, dw, dh);
      canvas.toBlob(resolve, "image/png");
    });

  const downloadZip = async () => {
    if (!imgEl) return;
    setBusy(true);
    try {
      const zip = new JSZip();
      for (const s of SIZES) {
        const blob = await renderSize(s);
        if (blob) {
          const name = s === 180 ? "apple-touch-icon.png" : `favicon-${s}x${s}.png`;
          zip.file(name, blob);
        }
      }
      const snippet = `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">\n<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">\n<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">`;
      zip.file("head-snippet.html", snippet);
      const content = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(content);
      const a = document.createElement("a");
      a.href = url;
      a.download = "toolr-favicons.zip";
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{imgEl ? "Logo loaded — click to replace" : "Upload square logo or image"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {preview && (
        <>
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
            <label className="flex flex-1 items-center gap-3 text-xs text-zinc-600 dark:text-zinc-400">
              Corner Radius ({radiusPct}%)
              <input type="range" min={0} max={50} value={radiusPct} onChange={(e) => setRadiusPct(Number(e.target.value))} className="w-40 accent-emerald-500" />
            </label>
            <button onClick={downloadZip} disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-50">
              <Download className="h-3.5 w-3.5" /> {busy ? "Packing ZIP..." : "Download Favicon Pack (.zip)"}
            </button>
          </div>
          <div className="flex flex-wrap items-end justify-center gap-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
            {SIZES.map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <img
                  src={preview}
                  alt={`${s}x${s}`}
                  style={{ width: Math.min(s, 128), height: Math.min(s, 128), borderRadius: `${radiusPct}%` }}
                  className="object-cover"
                />
                <span className="font-mono text-[11px] text-zinc-500">{s}px</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
