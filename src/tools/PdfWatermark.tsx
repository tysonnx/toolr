"use client";
import { useRef, useState } from "react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import { Upload, Download } from "lucide-react";

export default function PdfWatermark() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [fileName, setFileName] = useState("");
  const [text, setText] = useState("CONFIDENTIAL");
  const [opacity, setOpacity] = useState(0.22);
  const [fontSize, setFontSize] = useState(48);
  const [angle, setAngle] = useState(45);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setBytes(await f.arrayBuffer());
    setFileName(f.name);
  };

  const apply = async () => {
    if (!bytes || !text.trim()) return;
    setBusy(true);
    try {
      const doc = await PDFDocument.load(bytes);
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        const tw = font.widthOfTextAtSize(text, fontSize);
        page.drawText(text, {
          x: width / 2 - (tw / 2) * Math.cos((angle * Math.PI) / 180),
          y: height / 2 - (tw / 2) * Math.sin((angle * Math.PI) / 180),
          size: fontSize,
          font,
          color: rgb(0.45, 0.45, 0.5),
          opacity,
          rotate: degrees(angle),
        });
      }
      const out = await doc.save();
      const blob = new Blob([out as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `watermarked-${fileName}`;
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
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName || "Upload a PDF to add a diagonal text watermark"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {bytes && (
        <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">
            Watermark Text
            <input value={text} onChange={(e) => setText(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Font Size ({fontSize}pt)
            <input type="range" min={16} max={96} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Opacity ({Math.round(opacity * 100)}%)
            <input type="range" min={0.05} max={0.8} step={0.05} value={opacity} onChange={(e) => setOpacity(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            Angle ({angle}°)
            <input type="range" min={-90} max={90} value={angle} onChange={(e) => setAngle(Number(e.target.value))} className="w-full accent-emerald-500" />
          </label>
          <div className="flex items-end justify-end sm:col-span-1 lg:col-span-3">
            <button onClick={apply} disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> {busy ? "Stamping..." : "Download Watermarked PDF"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
