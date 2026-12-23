"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download } from "lucide-react";

export default function CompressPdf() {
  const [result, setResult] = useState<{ name: string; orig: number; next: number; url: string } | null>(null);
  const [stripMeta, setStripMeta] = useState(true);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    try {
      const buf = await f.arrayBuffer();
      const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
      if (stripMeta) {
        doc.setTitle("");
        doc.setAuthor("");
        doc.setSubject("");
        doc.setKeywords([]);
        doc.setCreator("");
        doc.setProducer("");
      }
      const out = await doc.save({ useObjectStreams: true, addDefaultPage: false });
      if (result?.url) URL.revokeObjectURL(result.url);
      const blob = new Blob([out as BlobPart], { type: "application/pdf" });
      setResult({
        name: f.name,
        orig: f.size,
        next: out.byteLength,
        url: URL.createObjectURL(blob),
      });
    } finally {
      setBusy(false);
    }
  };

  const saved = result ? Math.round(((result.orig - result.next) / result.orig) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3 text-xs text-zinc-700 dark:text-zinc-300">
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={stripMeta} onChange={(e) => setStripMeta(e.target.checked)} className="accent-emerald-500" />
          Strip document metadata for smaller size & privacy
        </label>
      </div>
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{busy ? "Optimizing PDF..." : "Drop a PDF to optimize with object streams"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {result && (
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5">
          <div>
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{result.name}</p>
            <p className="mt-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">
              {(result.orig / 1024).toFixed(1)} KB → {(result.next / 1024).toFixed(1)} KB ({saved >= 0 ? `-${saved}%` : `+${Math.abs(saved)}%`})
            </p>
          </div>
          <a href={result.url} download={`compressed-${result.name}`} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Download className="h-3.5 w-3.5" /> Download Optimized PDF
          </a>
        </div>
      )}
    </div>
  );
}
