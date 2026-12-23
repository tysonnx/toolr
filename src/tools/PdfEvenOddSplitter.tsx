"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, Upload } from "lucide-react";

export default function PdfEvenOddSplitter() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [name, setName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setBytes(await f.arrayBuffer());
    setName(f.name);
  };

  const extract = async (mode: "odd" | "even") => {
    if (!bytes) return;
    const src = await PDFDocument.load(bytes);
    const out = await PDFDocument.create();
    const indices = src.getPageIndices().filter((i) => (mode === "odd" ? i % 2 === 0 : i % 2 === 1));
    if (indices.length === 0) return;
    const pages = await out.copyPages(src, indices);
    pages.forEach((p) => out.addPage(p));
    const pdf = await out.save();
    const url = URL.createObjectURL(new Blob([pdf as BlobPart], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${mode}-${name}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{name || "Select a PDF to split into odd and even pages"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      {bytes && (
        <div className="flex flex-wrap gap-3">
          <button onClick={() => extract("odd")} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download Odd Pages (1, 3, 5...)</button>
          <button onClick={() => extract("even")} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"><Download className="h-3.5 w-3.5" /> Download Even Pages (2, 4, 6...)</button>
        </div>
      )}
    </div>
  );
}
