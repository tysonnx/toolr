"use client";
import { useRef, useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import { Upload, Download, RotateCw } from "lucide-react";

export default function RotatePdf() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [angle, setAngle] = useState(90);
  const [range, setRange] = useState("all");
  const [busy, setBusy] = useState(false);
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
    setBusy(true);
    try {
      const doc = await PDFDocument.load(bytes);
      const pages = doc.getPages();
      const targets = new Set<number>();
      if (range.trim().toLowerCase() === "all" || !range.trim()) {
        pages.forEach((_, i) => targets.add(i));
      } else {
        range.split(",").forEach((part) => {
          const [a, b] = part.trim().split("-").map(Number);
          if (!Number.isNaN(a) && !Number.isNaN(b)) {
            for (let p = Math.min(a, b); p <= Math.max(a, b); p++) targets.add(p - 1);
          } else if (!Number.isNaN(a)) {
            targets.add(a - 1);
          }
        });
      }
      pages.forEach((p, idx) => {
        if (targets.has(idx)) {
          const cur = p.getRotation().angle;
          p.setRotation(degrees((cur + angle) % 360));
        }
      });
      const out = await doc.save();
      const blob = new Blob([out as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `rotated-${fileName}`;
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
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName ? `${fileName} (${pageCount} pages)` : "Upload a PDF to rotate pages"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {bytes && (
        <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <div className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            <span>Rotation Angle</span>
            <div className="flex gap-2">
              {[90, 180, 270].map((a) => (
                <button
                  key={a}
                  onClick={() => setAngle(a)}
                  className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs ${angle === a ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}
                >
                  <RotateCw className="h-3 w-3" /> {a}°
                </button>
              ))}
            </div>
          </div>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Pages (e.g. all, 1, 2-4)
            <input value={range} onChange={(e) => setRange(e.target.value)} className="w-40 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
          </label>
          <button onClick={apply} disabled={busy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Download className="h-3.5 w-3.5" /> {busy ? "Rotating..." : "Download Rotated PDF"}
          </button>
        </div>
      )}
    </div>
  );
}
