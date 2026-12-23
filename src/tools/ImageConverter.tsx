"use client";
import { useState, useRef } from "react";
import JSZip from "jszip";
import { Download, Upload, Trash2, Archive, CheckCircle2 } from "lucide-react";

type Format = "image/webp" | "image/jpeg" | "image/png";

interface QueueItem {
  id: string;
  file: File;
  originalSize: number;
  convertedBlob: Blob | null;
  convertedSize: number | null;
  previewUrl: string;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function ImageConverter() {
  const [items, setItems] = useState<QueueItem[]>([]);
  const [format, setFormat] = useState<Format>("image/webp");
  const [quality, setQuality] = useState(0.82);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const addFiles = (files: FileList | null) => {
    if (!files) return;
    const next: QueueItem[] = Array.from(files)
      .filter((f) => f.type.startsWith("image/"))
      .map((file) => ({
        id: crypto.randomUUID(),
        file,
        originalSize: file.size,
        convertedBlob: null,
        convertedSize: null,
        previewUrl: URL.createObjectURL(file),
      }));
    setItems((prev) => [...prev, ...next]);
  };

  const convertAll = async () => {
    setBusy(true);
    const updated = await Promise.all(
      items.map(
        (item) =>
          new Promise<QueueItem>((resolve) => {
            const img = new Image();
            img.onload = () => {
              const canvas = document.createElement("canvas");
              canvas.width = img.width;
              canvas.height = img.height;
              canvas.getContext("2d")?.drawImage(img, 0, 0);
              canvas.toBlob(
                (blob) => {
                  resolve({
                    ...item,
                    convertedBlob: blob,
                    convertedSize: blob ? blob.size : null,
                  });
                },
                format,
                quality
              );
            };
            img.src = item.previewUrl;
          })
      )
    );
    setItems(updated);
    setBusy(false);
  };

  const downloadZip = async () => {
    const zip = new JSZip();
    const ext = format.split("/")[1];
    items.forEach((item) => {
      if (!item.convertedBlob) return;
      const base = item.file.name.replace(/\.[^.]+$/, "");
      zip.file(`${base}.${ext}`, item.convertedBlob);
    });
    const content = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(content);
    const a = document.createElement("a");
    a.href = url;
    a.download = `toolr-converted-${Date.now()}.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadOne = (item: QueueItem) => {
    if (!item.convertedBlob) return;
    const ext = format.split("/")[1];
    const base = item.file.name.replace(/\.[^.]+$/, "");
    const url = URL.createObjectURL(item.convertedBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${base}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    items.forEach((i) => URL.revokeObjectURL(i.previewUrl));
    setItems([]);
  };

  const doneCount = items.filter((i) => i.convertedBlob).length;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-4">
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            addFiles(e.dataTransfer.files);
          }}
          className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8 text-center transition hover:border-emerald-500/50"
        >
          <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
            Drop multiple images here or click to browse
          </p>
          <p className="mt-1 text-xs text-zinc-500">Batch PNG, JPG, and WebP</p>
          <input
            ref={inputRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => addFiles(e.target.files)}
          />
        </div>

        {items.length > 0 && (
          <div className="space-y-2">
            {items.map((item) => {
              const savings =
                item.convertedSize !== null
                  ? Math.round((1 - item.convertedSize / item.originalSize) * 100)
                  : null;
              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.previewUrl}
                      alt={item.file.name}
                      className="h-10 w-10 rounded-lg object-cover bg-white dark:bg-zinc-950"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        {item.file.name}
                      </p>
                      <p className="text-[11px] text-zinc-500">
                        {formatBytes(item.originalSize)}
                        {item.convertedSize !== null && (
                          <span className="ml-1.5 text-emerald-600 dark:text-emerald-400">
                            → {formatBytes(item.convertedSize)} ({savings && savings > 0 ? `-${savings}%` : `+${Math.abs(savings ?? 0)}%`})
                          </span>
                        )}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.convertedBlob ? (
                      <button
                        onClick={() => downloadOne(item)}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-1.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
                      >
                        <Download className="h-3 w-3" /> Save
                      </button>
                    ) : (
                      <span className="text-[11px] text-zinc-600">Pending</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-5 h-fit">
        <div>
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Output Format</label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value as Format)}
            className="mt-1.5 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
          >
            <option value="image/webp">WebP (Smallest)</option>
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG (Lossless)</option>
          </select>
        </div>

        {format !== "image/png" && (
          <div>
            <div className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
              <span>Quality</span>
              <span>{Math.round(quality * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.02"
              value={quality}
              onChange={(e) => setQuality(parseFloat(e.target.value))}
              className="mt-2 w-full accent-emerald-500"
            />
          </div>
        )}

        <button
          disabled={items.length === 0 || busy}
          onClick={convertAll}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 transition hover:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-40"
        >
          <CheckCircle2 className="h-4 w-4" />
          {busy ? "Converting..." : `Convert ${items.length || ""} Image${items.length === 1 ? "" : "s"}`}
        </button>

        {doneCount > 1 && (
          <button
            onClick={downloadZip}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-700 dark:text-emerald-300 transition hover:bg-emerald-500/20"
          >
            <Archive className="h-4 w-4" />
            Download All as ZIP
          </button>
        )}

        {items.length > 0 && (
          <button
            onClick={clearAll}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 px-4 py-2 text-xs text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 transition"
          >
            <Trash2 className="h-3.5 w-3.5" /> Clear Queue
          </button>
        )}
      </div>
    </div>
  );
}