"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Download, Upload } from "lucide-react";

export default function PdfDuplicatePages() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [name, setName] = useState("");
  const [pageNum, setPageNum] = useState(1);
  const [copies, setCopies] = useState(2);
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
    const target = Math.max(0, Math.min(src.getPageCount() - 1, pageNum - 1));
    const indices: number[] = [];
    for (let i = 0; i < src.getPageCount(); i++) {
      indices.push(i);
      if (i === target) for (let c = 1; c < copies; c++) indices.push(i);
    }
    const pages = await out.copyPages(src, indices);
    pages.forEach((p) => out.addPage(p));
    const pdf = await out.save();
    const url = URL.createObjectURL(new Blob([pdf as BlobPart], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `duplicated-${name}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{name || "Select a PDF to duplicate a page"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      {bytes && (
        <div className="flex flex-wrap items-end gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Page #<input type="number" min={1} value={pageNum} onChange={(e) => setPageNum(Number(e.target.value))} className="block w-24 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Total copies<input type="number" min={2} max={20} value={copies} onChange={(e) => setCopies(Number(e.target.value))} className="block w-24 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
          <button onClick={apply} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download PDF</button>
        </div>
      )}
    </div>
  );
}
