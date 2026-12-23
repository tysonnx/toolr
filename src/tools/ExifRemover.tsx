"use client";
import { useRef, useState } from "react";
import { Upload, ShieldCheck, Download } from "lucide-react";

export default function ExifRemover() {
  const [file, setFile] = useState<File | null>(null);
  const [cleanUrl, setCleanUrl] = useState<string | null>(null);
  const [cleanSize, setCleanSize] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const stripMetadata = () => {
    if (!file) return;
    const img = new Image();
    const srcUrl = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      canvas.getContext("2d")?.drawImage(img, 0, 0);
      URL.revokeObjectURL(srcUrl);
      const mime = file.type === "image/png" ? "image/png" : "image/jpeg";
      canvas.toBlob(
        (blob) => {
          if (!blob) return;
          if (cleanUrl) URL.revokeObjectURL(cleanUrl);
          setCleanUrl(URL.createObjectURL(blob));
          setCleanSize(blob.size);
        },
        mime,
        0.95
      );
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
          {file ? file.name : "Drop a photo to strip EXIF, GPS, and camera metadata"}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            setFile(e.target.files?.[0] ?? null);
            setCleanUrl(null);
            setCleanSize(null);
          }}
        />
      </div>

      <button
        disabled={!file}
        onClick={stripMetadata}
        className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-40"
      >
        <ShieldCheck className="h-4 w-4" /> Remove Metadata
      </button>

      {cleanUrl && cleanSize !== null && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-xs">
          <span className="text-emerald-700 dark:text-emerald-300">
            Metadata stripped cleanly ({(cleanSize / 1024).toFixed(1)} KB)
          </span>
          <a
            href={cleanUrl}
            download={`clean-${file?.name || "photo.jpg"}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3.5 py-1.5 font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            <Download className="h-3.5 w-3.5" /> Download Clean Image
          </a>
        </div>
      )}
    </div>
  );
}