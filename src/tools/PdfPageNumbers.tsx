"use client";
import { useRef, useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Upload, Download } from "lucide-react";

export default function PdfPageNumbers() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(0);
  const [position, setPosition] = useState<"bottom-center" | "bottom-right" | "bottom-left" | "top-center" | "top-right">("bottom-center");
  const [format, setFormat] = useState<"num" | "of">("of");
  const [fontSize, setFontSize] = useState(11);
  const [startAt, setStartAt] = useState(1);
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
      const font = await doc.embedFont(StandardFonts.Helvetica);
      const pages = doc.getPages();
      const total = pages.length + startAt - 1;

      pages.forEach((page, i) => {
        const { width, height } = page.getSize();
        const label = format === "of" ? `Page ${i + startAt} of ${total}` : `${i + startAt}`;
        const tw = font.widthOfTextAtSize(label, fontSize);
        let x = (width - tw) / 2;
        if (position.endsWith("right")) x = width - tw - 28;
        if (position.endsWith("left")) x = 28;
        const y = position.startsWith("top") ? height - 28 : 22;
        page.drawText(label, { x, y, size: fontSize, font, color: rgb(0.25, 0.25, 0.28) });
      });

      const out = await doc.save();
      const blob = new Blob([out as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `numbered-${fileName}`;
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
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName ? `${fileName} (${pageCount} pages)` : "Upload a PDF to stamp page numbers"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {bytes && (
        <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Position
            <select value={position} onChange={(e) => setPosition(e.target.value as typeof position)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-right">Bottom Right</option>
              <option value="bottom-left">Bottom Left</option>
              <option value="top-center">Top Center</option>
              <option value="top-right">Top Right</option>
            </select>
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Format
            <select value={format} onChange={(e) => setFormat(e.target.value as typeof format)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
              <option value="of">Page 1 of N</option>
              <option value="num">1, 2, 3...</option>
            </select>
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Start Number
            <input type="number" min={1} value={startAt} onChange={(e) => setStartAt(Math.max(1, Number(e.target.value)))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Font Size ({fontSize}pt)
            <input type="range" min={8} max={24} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
          <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
            <button onClick={apply} disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> {busy ? "Applying..." : "Download Numbered PDF"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
