"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download } from "lucide-react";

export default function CropPdf() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [fileName, setFileName] = useState("");
  const [top, setTop] = useState(20);
  const [right, setRight] = useState(20);
  const [bottom, setBottom] = useState(20);
  const [left, setLeft] = useState(20);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setBytes(await f.arrayBuffer());
    setFileName(f.name);
  };

  const apply = async () => {
    if (!bytes) return;
    setBusy(true);
    try {
      const doc = await PDFDocument.load(bytes);
      for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        const nw = Math.max(10, width - left - right);
        const nh = Math.max(10, height - top - bottom);
        page.setCropBox(left, bottom, nw, nh);
        page.setMediaBox(left, bottom, nw, nh);
      }
      const out = await doc.save();
      const blob = new Blob([out as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `cropped-${fileName}`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName || "Upload a PDF to trim margins on every page"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {bytes && (
        <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Top Margin (pt)
              <input type="number" min={0} max={300} value={top} onChange={(e) => setTop(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Right Margin (pt)
              <input type="number" min={0} max={300} value={right} onChange={(e) => setRight(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Bottom Margin (pt)
              <input type="number" min={0} max={300} value={bottom} onChange={(e) => setBottom(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Left Margin (pt)
              <input type="number" min={0} max={300} value={left} onChange={(e) => setLeft(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            </label>
          </div>
          <div className="flex justify-end">
            <button onClick={apply} disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> {busy ? "Cropping..." : "Download Cropped PDF"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
