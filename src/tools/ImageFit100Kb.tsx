"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Upload } from "lucide-react";
import { consumePendingFile } from "@/lib/pipeline";

function formatKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function canvasToBlob(canvas: HTMLCanvasElement, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
}

async function compressToTarget(img: HTMLImageElement, targetBytes: number): Promise<{
  blob: Blob;
  width: number;
  height: number;
  quality: number;
} | null> {
  let scale = 1;
  for (let pass = 0; pass < 7; pass++) {
    const w = Math.max(120, Math.round(img.naturalWidth * scale));
    const h = Math.max(120, Math.round(img.naturalHeight * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);

    let lo = 0.08;
    let hi = 0.95;
    let best: { blob: Blob; quality: number } | null = null;
    let smallest: { blob: Blob; quality: number } | null = null;

    for (let i = 0; i < 8; i++) {
      const mid = (lo + hi) / 2;
      const blob = await canvasToBlob(canvas, mid);
      if (!blob) continue;
      if (!smallest || blob.size < smallest.blob.size) {
        smallest = { blob, quality: mid };
      }
      if (blob.size <= targetBytes) {
        best = { blob, quality: mid };
        lo = mid;
      } else {
        hi = mid;
      }
    }

    if (best) {
      return { blob: best.blob, width: w, height: h, quality: best.quality };
    }
    if (pass === 6 && smallest) {
      return { blob: smallest.blob, width: w, height: h, quality: smallest.quality };
    }
    scale *= 0.8;
  }
  return null;
}

export default function ImageFit100Kb() {
  const [targetKb, setTargetKb] = useState(100);
  const [fileName, setFileName] = useState("photo");
  const [originalSize, setOriginalSize] = useState(0);
  const [result, setResult] = useState<{
    url: string;
    size: number;
    width: number;
    height: number;
    quality: number;
  } | null>(null);
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const runCompression = async (img: HTMLImageElement, kb: number) => {
    setBusy(true);
    try {
      const out = await compressToTarget(img, Math.max(10, kb) * 1024);
      if (!out) return;
      setResult((prev) => {
        if (prev?.url) URL.revokeObjectURL(prev.url);
        return {
          url: URL.createObjectURL(out.blob),
          size: out.blob.size,
          width: out.width,
          height: out.height,
          quality: out.quality,
        };
      });
    } finally {
      setBusy(false);
    }
  };

  const loadFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name.replace(/\.[^.]+$/, "") || "photo");
    setOriginalSize(file.size);
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        setImgEl(img);
        void runCompression(img, targetKb);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const pending = consumePendingFile();
    if (!pending || !pending.type.startsWith("image/")) return;
    let active = true;
    const baseName = pending.name.replace(/\.[^.]+$/, "") || "photo";
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        if (!active) return;
        setFileName(baseName);
        setOriginalSize(pending.size);
        setImgEl(img);
        void compressToTarget(img, 100 * 1024).then((out) => {
          if (!active || !out) return;
          setResult((prev) => {
            if (prev?.url) URL.revokeObjectURL(prev.url);
            return {
              url: URL.createObjectURL(out.blob),
              size: out.blob.size,
              width: out.width,
              height: out.height,
              quality: out.quality,
            };
          });
        });
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(pending);
    return () => {
      active = false;
    };
  }, []);

  const download = () => {
    if (!result) return;
    const a = document.createElement("a");
    a.href = result.url;
    a.download = `${fileName}-${targetKb}kb.jpg`;
    a.click();
  };

  return (
    <div className="space-y-5">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-stone-300 bg-stone-100/70 p-6 text-center transition hover:border-stone-500 dark:border-white/[0.14] dark:bg-[#18181b] dark:hover:border-white/[0.3]"
      >
        <Upload className="mx-auto mb-2 h-5 w-5 text-stone-500 dark:text-zinc-400" />
        <p className="text-sm font-medium text-stone-800 dark:text-zinc-200">
          {imgEl ? `Loaded: ${fileName} (${formatKb(originalSize)})` : "Select an image to fit under target size"}
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
          Downloads as {fileName}-{targetKb}kb.jpg. Original is never overwritten.
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => loadFile(e.target.files?.[0])}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
        <div className="flex flex-wrap items-center gap-2">
          {[50, 100, 200, 500].map((kb) => (
            <button
              key={kb}
              type="button"
              onClick={() => {
                setTargetKb(kb);
                if (imgEl) void runCompression(imgEl, kb);
              }}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                targetKb === kb
                  ? "border-stone-900 bg-stone-900 text-stone-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-stone-200 bg-white text-stone-600 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
              }`}
            >
              {kb} KB
            </button>
          ))}
          <input
            type="number"
            min={10}
            max={5000}
            value={targetKb}
            onChange={(e) => {
              const v = Math.max(10, Number(e.target.value) || 100);
              setTargetKb(v);
              if (imgEl) void runCompression(imgEl, v);
            }}
            aria-label="Custom target KB"
            className="w-24 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 font-mono text-xs text-stone-900 outline-none focus:border-stone-500 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
          />
        </div>

        {result && (
          <button
            type="button"
            disabled={busy}
            onClick={download}
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-medium text-stone-50 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950"
          >
            <Download className="h-3.5 w-3.5" />
            Download {formatKb(result.size)}
          </button>
        )}
      </div>

      {busy && (
        <p className="text-xs text-stone-500 dark:text-zinc-400">Optimizing JPEG quality...</p>
      )}

      {result && (
        <div className="space-y-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
          <div className="flex flex-wrap gap-4 font-mono text-xs text-stone-600 dark:text-zinc-400">
            <span>Original: {formatKb(originalSize)}</span>
            <span>Output: {formatKb(result.size)}</span>
            <span>Size: {result.width}×{result.height}</span>
            <span>Quality: {Math.round(result.quality * 100)}%</span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.url}
            alt="Compressed preview"
            className="mx-auto max-h-96 rounded-xl border border-stone-200 dark:border-white/[0.08]"
          />
        </div>
      )}
    </div>
  );
}
