"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, Upload } from "lucide-react";

export default function PdfReversePages() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [name, setName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setBytes(await f.arrayBuffer());
    setName(f.name);
  };

  const apply = async () => {
    if (!bytes) return;
    const src = await PDFDocument.load(bytes);
    const out = await PDFDocument.create();
    const indices = src.getPageIndices().reverse();
    const pages = await out.copyPages(src, indices);
    pages.forEach((p) => out.addPage(p));
    const pdf = await out.save();
    const url = URL.createObjectURL(new Blob([pdf as BlobPart], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `reversed-${name}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{name || "Select a PDF to reverse all pages"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      {bytes && <button onClick={apply} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download Reversed PDF</button>}
    </div>
  );
}
