"use client";

import { useEffect, useRef, useState } from "react";
import JSZip from "jszip";
import { Download, Loader2, Upload } from "lucide-react";
import { consumePendingFile } from "@/lib/pipeline";

interface RenderedPage {
  pageNumber: number;
  url: string;
  blob: Blob;
  width: number;
  height: number;
}

export default function PdfToImages() {
  const [file, setFile] = useState<File | null>(null);
  const [scale, setScale] = useState(2);
  const [format, setFormat] = useState<"png" | "jpeg">("png");
  const [quality, setQuality] = useState(0.9);
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [pages, setPages] = useState<RenderedPage[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const revokeAll = (list: RenderedPage[]) => {
    for (const p of list) URL.revokeObjectURL(p.url);
  };

  useEffect(() => {
    const pending = consumePendingFile();
    if (!pending) return;
    if (pending.type === "application/pdf" || pending.name.toLowerCase().endsWith(".pdf")) {
      queueMicrotask(() => setFile(pending));
    }
  }, []);

  useEffect(() => {
    return () => revokeAll(pages);
  }, [pages]);

  const convert = async (targetFile?: File) => {
    const src = targetFile ?? file;
    if (!src) return;
    setBusy(true);
    setError("");
    setProgress("Loading PDF engine...");
    revokeAll(pages);
    setPages([]);

    try {
      const pdfjs = await import("pdfjs-dist");
      pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";

      const data = new Uint8Array(await src.arrayBuffer());
      const doc = await pdfjs.getDocument({ data }).promise;
      const total = doc.numPages;
      const out: RenderedPage[] = [];

      for (let i = 1; i <= total; i++) {
        setProgress(`Rendering page ${i} of ${total}...`);
        const page = await doc.getPage(i);
        const viewport = page.getViewport({ scale });
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;

        if (format === "jpeg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }

        await page.render({ canvas, canvasContext: ctx, viewport }).promise;
        const mime = format === "png" ? "image/png" : "image/jpeg";
        const blob = await new Promise<Blob | null>((resolve) =>
          canvas.toBlob(resolve, mime, format === "jpeg" ? quality : undefined)
        );
        if (!blob) continue;
        out.push({
          pageNumber: i,
          url: URL.createObjectURL(blob),
          blob,
          width: canvas.width,
          height: canvas.height,
        });
      }

      setPages(out);
      setProgress(`Rendered ${out.length} page${out.length === 1 ? "" : "s"}.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to render PDF.");
      setProgress("");
    } finally {
      setBusy(false);
    }
  };

  const downloadZip = async () => {
    if (!pages.length) return;
    const base = (file?.name ?? "document").replace(/\.pdf$/i, "");
    const ext = format === "png" ? "png" : "jpg";
    const zip = new JSZip();
    for (const p of pages) {
      zip.file(`${base}-page-${String(p.pageNumber).padStart(2, "0")}.${ext}`, p.blob);
    }
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${base}-pages.zip`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadSingle = (p: RenderedPage) => {
    const base = (file?.name ?? "document").replace(/\.pdf$/i, "");
    const ext = format === "png" ? "png" : "jpg";
    const a = document.createElement("a");
    a.href = p.url;
    a.download = `${base}-page-${String(p.pageNumber).padStart(2, "0")}.${ext}`;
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
          {file ? file.name : "Select a PDF to render pages as PNG or JPG"}
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
          Uses pdfjs-dist locally in your browser. Nothing is uploaded.
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setFile(f);
              setError("");
            }
          }}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            {(["png", "jpeg"] as const).map((fmt) => (
              <button
                key={fmt}
                type="button"
                onClick={() => setFormat(fmt)}
                className={`rounded-lg border px-3 py-1.5 font-medium uppercase transition ${
                  format === fmt
                    ? "border-stone-900 bg-stone-900 text-stone-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-stone-200 bg-white text-stone-600 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>

          <label className="inline-flex items-center gap-2 text-stone-600 dark:text-zinc-400">
            Scale
            <select
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-900 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
            >
              <option value={1}>1x</option>
              <option value={1.5}>1.5x</option>
              <option value={2}>2x</option>
              <option value={3}>3x</option>
            </select>
          </label>

          {format === "jpeg" && (
            <label className="inline-flex items-center gap-2 text-stone-600 dark:text-zinc-400">
              Quality {Math.round(quality * 100)}%
              <input
                type="range"
                min={0.4}
                max={1}
                step={0.05}
                value={quality}
                onChange={(e) => setQuality(Number(e.target.value))}
                className="w-24 accent-stone-900 dark:accent-zinc-100"
              />
            </label>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={!file || busy}
            onClick={() => void convert()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-medium text-stone-50 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950"
          >
            {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Render Pages
          </button>
          {pages.length > 0 && (
            <button
              type="button"
              onClick={() => void downloadZip()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-medium text-stone-800 dark:border-white/[0.12] dark:bg-[#111113] dark:text-zinc-200"
            >
              <Download className="h-3.5 w-3.5" /> Download ZIP
            </button>
          )}
        </div>
      </div>

      {progress && <p className="text-xs text-stone-500 dark:text-zinc-400">{progress}</p>}
      {error && (
        <p className="rounded-xl border border-stone-300 bg-stone-100 px-3.5 py-2 text-xs text-stone-800 dark:border-white/[0.14] dark:bg-[#18181b] dark:text-zinc-200">
          {error}
        </p>
      )}

      {pages.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pages.map((p) => (
            <div
              key={p.pageNumber}
              className="space-y-2 rounded-2xl border border-stone-200 bg-[#fafaf8] p-3 dark:border-white/[0.08] dark:bg-[#18181b]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.url}
                alt={`Page ${p.pageNumber}`}
                className="w-full rounded-lg border border-stone-200 bg-white dark:border-white/[0.08]"
              />
              <div className="flex items-center justify-between text-xs text-stone-600 dark:text-zinc-400">
                <span className="font-mono">
                  Page {p.pageNumber} · {p.width}×{p.height}
                </span>
                <button
                  type="button"
                  onClick={() => downloadSingle(p)}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1 font-medium text-stone-800 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-200"
                >
                  <Download className="h-3 w-3" /> Save
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
