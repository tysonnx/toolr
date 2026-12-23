"use client";
import { useRef, useState } from "react";
import { PDFDocument, rgb } from "pdf-lib";
import { Upload, Download } from "lucide-react";

export default function RedactPdf() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(1);
  const [pageNum, setPageNum] = useState(1);
  const [x, setX] = useState(50);
  const [y, setY] = useState(700);
  const [w, setW] = useState(220);
  const [h, setH] = useState(26);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    const buf = await f.arrayBuffer();
    const doc = await PDFDocument.load(buf);
    setBytes(buf);
    setFileName(f.name);
    setPageCount(doc.getPageCount());
  };

  const apply = async () => {
    if (!bytes) return;
    const doc = await PDFDocument.load(bytes);
    const page = doc.getPage(Math.min(Math.max(1, pageNum), doc.getPageCount()) - 1);
    page.drawRectangle({ x, y, width: w, height: h, color: rgb(0, 0, 0) });
    const out = await doc.save();
    const blob = new Blob([out as BlobPart], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `redacted-${fileName}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName ? `${fileName} (${pageCount} pages)` : "Upload a PDF to stamp a blackout redaction bar"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {bytes && (
        <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Page (1–{pageCount})<input type="number" min={1} max={pageCount} value={pageNum} onChange={(e) => setPageNum(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">X (pt)<input type="number" value={x} onChange={(e) => setX(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Y from bottom (pt)<input type="number" value={y} onChange={(e) => setY(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Width (pt)<input type="number" value={w} onChange={(e) => setW(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Height (pt)<input type="number" value={h} onChange={(e) => setH(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
          </div>
          <p className="text-[11px] text-amber-700 dark:text-amber-300/90">Note: Visual overlay masks text. For irreversible legal redaction, rasterize pages to images first.</p>
          <div className="flex justify-end">
            <button onClick={apply} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download Redacted PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
