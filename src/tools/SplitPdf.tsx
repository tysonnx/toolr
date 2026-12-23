"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download } from "lucide-react";

export default function SplitPdf() {
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [fromPage, setFromPage] = useState(1);
  const [toPage, setToPage] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (f: File | undefined) => {
    if (!f) return;
    try {
      const bytes = await f.arrayBuffer();
      const doc = await PDFDocument.load(bytes);
      const total = doc.getPageCount();
      setFile(f);
      setPageCount(total);
      setFromPage(1);
      setToPage(total);
      setError(null);
    } catch {
      setError("Could not read PDF file.");
    }
  };

  const extract = async () => {
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const start = Math.max(1, fromPage);
      const end = Math.min(pageCount, Math.max(start, toPage));
      const src = await PDFDocument.load(await file.arrayBuffer());
      const out = await PDFDocument.create();
      const indices = Array.from({ length: end - start + 1 }, (_, i) => start - 1 + i);
      const pages = await out.copyPages(src, indices);
      pages.forEach((p) => out.addPage(p));
      const bytes = await out.save();
      const blob = new Blob([bytes.buffer as ArrayBuffer], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `toolr-pages-${start}-${end}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (e) {
      setError((e as Error).message || "Failed to split PDF.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {file ? `${file.name} (${pageCount} pages)` : "Drop a PDF or click to browse"}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {pageCount > 0 && (
        <div className="flex flex-wrap items-end gap-3">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            From page
            <input
              type="number"
              min={1}
              max={pageCount}
              value={fromPage}
              onChange={(e) => setFromPage(Number(e.target.value) || 1)}
              className="block w-24 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
            />
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            To page
            <input
              type="number"
              min={1}
              max={pageCount}
              value={toPage}
              onChange={(e) => setToPage(Number(e.target.value) || pageCount)}
              className="block w-24 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
            />
          </label>
          <button
            disabled={busy}
            onClick={extract}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" />
            {busy ? "Extracting..." : "Extract PDF"}
          </button>
        </div>
      )}
    </div>
  );
}