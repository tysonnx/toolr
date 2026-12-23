"use client";
import { useRef, useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download, Upload } from "lucide-react";

export default function PdfHeaderFooter() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [name, setName] = useState("");
  const [header, setHeader] = useState("Confidential Draft");
  const [footer, setFooter] = useState("Internal Review Only");
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setBytes(await f.arrayBuffer());
    setName(f.name);
  };

  const apply = async () => {
    if (!bytes) return;
    const doc = await PDFDocument.load(bytes);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    for (const page of doc.getPages()) {
      const { width, height } = page.getSize();
      if (header.trim()) {
        const tw = font.widthOfTextAtSize(header, 9);
        page.drawText(header, { x: (width - tw) / 2, y: height - 22, size: 9, font, color: rgb(0.4, 0.4, 0.45) });
      }
      if (footer.trim()) {
        const tw = font.widthOfTextAtSize(footer, 9);
        page.drawText(footer, { x: (width - tw) / 2, y: 18, size: 9, font, color: rgb(0.4, 0.4, 0.45) });
      }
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
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{name || "Select a PDF to stamp header and footer text"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      {bytes && (
        <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/50">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Header Text<input value={header} onChange={(e) => setHeader(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Footer Text<input value={footer} onChange={(e) => setFooter(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
          <div className="sm:col-span-2 flex justify-end"><button onClick={apply} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download PDF</button></div>
        </div>
      )}
    </div>
  );
}
