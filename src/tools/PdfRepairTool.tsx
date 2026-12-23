"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download, Wrench } from "lucide-react";

export default function PdfRepairTool() {
  const [status, setStatus] = useState<string | null>(null);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [pages, setPages] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setStatus("Rebuilding PDF xref table...");
    try {
      const buf = await f.arrayBuffer();
      const src = await PDFDocument.load(buf, { ignoreEncryption: true, updateMetadata: false });
      const rebuilt = await PDFDocument.create();
      const copied = await rebuilt.copyPages(src, src.getPageIndices());
      copied.forEach((p) => rebuilt.addPage(p));
      const out = await rebuilt.save({ useObjectStreams: false });
      if (outUrl) URL.revokeObjectURL(outUrl);
      setOutUrl(URL.createObjectURL(new Blob([out as BlobPart], { type: "application/pdf" })));
      setFileName(f.name);
      setPages(copied.length);
      setStatus(`Rebuilt cleanly: ${copied.length} page(s) recovered.`);
    } catch (e) {
      setStatus(`Repair failed: ${(e as Error).message}`);
      setOutUrl(null);
    }
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Upload a damaged or stubborn PDF to rebuild its structure</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {status && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <span className="inline-flex items-center gap-2 text-xs text-zinc-800 dark:text-zinc-200">
            <Wrench className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> {status}
          </span>
          {outUrl && (
            <a href={outUrl} download={`repaired-${fileName}`} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download Repaired PDF ({pages}p)
            </a>
          )}
        </div>
      )}
    </div>
  );
}
