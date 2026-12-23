"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download, Eraser } from "lucide-react";

export default function SignPdf() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [fileName, setFileName] = useState("");
  const [pageCount, setPageCount] = useState(1);
  const [targetPage, setTargetPage] = useState(1);
  const [corner, setCorner] = useState<"bottom-right" | "bottom-left" | "bottom-center">("bottom-right");
  const [sigWidth, setSigWidth] = useState(140);
  const [drawing, setDrawing] = useState(false);
  const padRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    const buf = await f.arrayBuffer();
    const doc = await PDFDocument.load(buf);
    setBytes(buf);
    setFileName(f.name);
    setPageCount(doc.getPageCount());
    setTargetPage(doc.getPageCount());
  };

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = padRef.current?.getContext("2d");
    if (!ctx) return;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    setDrawing(true);
  };

  const draw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = padRef.current?.getContext("2d");
    if (!ctx) return;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const clearPad = () => {
    const c = padRef.current;
    c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
  };

  const apply = async () => {
    if (!bytes || !padRef.current) return;
    const dataUrl = padRef.current.toDataURL("image/png");
    const doc = await PDFDocument.load(bytes);
    const png = await doc.embedPng(dataUrl);
    const page = doc.getPage(Math.min(Math.max(1, targetPage), doc.getPageCount()) - 1);
    const { width } = page.getSize();
    const h = (png.height / png.width) * sigWidth;
    let x = width - sigWidth - 36;
    if (corner === "bottom-left") x = 36;
    if (corner === "bottom-center") x = (width - sigWidth) / 2;
    page.drawImage(png, { x, y: 36, width: sigWidth, height: h });

    const out = await doc.save();
    const blob = new Blob([out as BlobPart], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `signed-${fileName}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName ? `${fileName} (${pageCount} pages)` : "Upload a PDF to stamp your drawn signature"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      <div className="space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Draw Your Signature</span>
          <button onClick={clearPad} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
            <Eraser className="h-3 w-3" /> Clear
          </button>
        </div>
        <canvas
          ref={padRef}
          width={560}
          height={160}
          onPointerDown={startDraw}
          onPointerMove={draw}
          onPointerUp={() => setDrawing(false)}
          onPointerLeave={() => setDrawing(false)}
          className="w-full touch-none rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white"
        />
      </div>

      {bytes && (
        <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Page Number (1–{pageCount})
            <input type="number" min={1} max={pageCount} value={targetPage} onChange={(e) => setTargetPage(Number(e.target.value))} className="w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Placement
            <select value={corner} onChange={(e) => setCorner(e.target.value as typeof corner)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
              <option value="bottom-right">Bottom Right</option>
              <option value="bottom-center">Bottom Center</option>
              <option value="bottom-left">Bottom Left</option>
            </select>
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Width ({sigWidth}pt)
            <input type="range" min={80} max={260} value={sigWidth} onChange={(e) => setSigWidth(Number(e.target.value))} className="accent-emerald-500" />
          </label>
          <button onClick={apply} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Download className="h-3.5 w-3.5" /> Download Signed PDF
          </button>
        </div>
      )}
    </div>
  );
}
