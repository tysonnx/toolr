"use client";
import { useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

function fmtKb(bytes: number) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export default function ImageCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [targetKb, setTargetKb] = useState(100);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [resultSize, setResultSize] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const compressToTarget = async () => {
    if (!file) return;
    setBusy(true);
    const img = new Image();
    const srcUrl = URL.createObjectURL(file);

    img.onload = async () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d")?.drawImage(img, 0, 0);
      URL.revokeObjectURL(srcUrl);

      const targetBytes = targetKb * 1024;
      let low = 0.05;
      let high = 0.95;
      let bestBlob: Blob | null = null;

      for (let i = 0; i < 8; i++) {
        const mid = (low + high) / 2;
        const blob = await new Promise<Blob | null>((res) =>
          canvas.toBlob(res, "image/jpeg", mid)
        );
        if (!blob) break;
        bestBlob = blob;
        if (blob.size > targetBytes) {
          high = mid;
        } else {
          low = mid;
        }
      }

      if (bestBlob) {
        if (resultUrl) URL.revokeObjectURL(resultUrl);
        setResultUrl(URL.createObjectURL(bestBlob));
        setResultSize(bestBlob.size);
      }
      setBusy(false);
    };
    img.src = srcUrl;
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {file ? `${file.name} (${fmtKb(file.size)})` : "Drop an image or click to browse"}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null);
            setResultUrl(null);
            setResultSize(null);
          }}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {[20, 50, 100, 200, 500].map((kb) => (
          <button
            key={kb}
            onClick={() => setTargetKb(kb)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              targetKb === kb
                ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950"
                : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            {kb} KB
          </button>
        ))}
        <input
          type="number"
          min={5}
          value={targetKb}
          onChange={(e) => setTargetKb(Math.max(5, Number(e.target.value) || 50))}
          className="w-24 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 font-mono text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
        />
        <button
          disabled={!file || busy}
          onClick={compressToTarget}
          className="ml-auto rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-40"
        >
          {busy ? "Compressing..." : `Compress to ~${targetKb} KB`}
        </button>
      </div>

      {resultUrl && resultSize !== null && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
          <div className="text-xs">
            <p className="text-zinc-600 dark:text-zinc-400">
              {file ? fmtKb(file.size) : ""} →{" "}
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">{fmtKb(resultSize)}</span>
            </p>
          </div>
          <a
            href={resultUrl}
            download={`toolr-compressed-${targetKb}kb.jpg`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            <Download className="h-3.5 w-3.5" /> Download JPG
          </a>
        </div>
      )}
    </div>
  );
}