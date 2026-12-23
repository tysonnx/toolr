"use client";
import { useRef, useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download, Upload } from "lucide-react";

const STAMPS = ["APPROVED", "DRAFT", "PAID", "CONFIDENTIAL", "FINAL"] as const;

export default function PdfStampBadge() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [name, setName] = useState("");
  const [stamp, setStamp] = useState<string>("APPROVED");
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setBytes(await f.arrayBuffer());
    setName(f.name);
  };

  const apply = async () => {
    if (!bytes) return;
    const doc = await PDFDocument.load(bytes);
    const font = await doc.embedFont(StandardFonts.HelveticaBold);
    const color = stamp === "PAID" || stamp === "APPROVED" ? rgb(0.06, 0.58, 0.4) : stamp === "CONFIDENTIAL" ? rgb(0.8, 0.15, 0.15) : rgb(0.35, 0.35, 0.4);
    for (const page of doc.getPages()) {
      const { width, height } = page.getSize();
      const tw = font.widthOfTextAtSize(stamp, 14);
      const x = width - tw - 44;
      const y = height - 48;
      page.drawRectangle({ x: x - 10, y: y - 6, width: tw + 20, height: 24, borderColor: color, borderWidth: 1.5 });
      page.drawText(stamp, { x, y, size: 14, font, color });
    }
    const out = await doc.save();
    const url = URL.createObjectURL(new Blob([out as BlobPart], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `stamped-${name}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{name || "Select a PDF to stamp a status badge"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      <div className="flex flex-wrap gap-2">
        {STAMPS.map((s) => (
          <button key={s} onClick={() => setStamp(s)} className={`rounded-lg px-3 py-1.5 text-xs ${stamp === s ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>{s}</button>
        ))}
        {bytes && <button onClick={apply} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download PDF</button>}
      </div>
    </div>
  );
}
