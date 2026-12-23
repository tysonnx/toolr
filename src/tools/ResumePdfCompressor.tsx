"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download, CheckCircle2, AlertTriangle } from "lucide-react";

const LIMITS = [
  { label: "100 KB (Strict Gov/Campus)", kb: 100 },
  { label: "250 KB (Tight Portal)", kb: 250 },
  { label: "500 KB (Ideal Resume)", kb: 500 },
  { label: "1 MB (Workday/Greenhouse)", kb: 1024 },
];

export default function ResumePdfCompressor() {
  const [targetKb, setTargetKb] = useState(500);
  const [stripMeta, setStripMeta] = useState(true);
  const [flattenTitle, setFlattenTitle] = useState(true);
  const [result, setResult] = useState<{ name: string; orig: number; next: number; pages: number; url: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    setError(null);
    try {
      const buf = await f.arrayBuffer();
      const src = await PDFDocument.load(buf, { ignoreEncryption: true });
      const outDoc = await PDFDocument.create();
      const copied = await outDoc.copyPages(src, src.getPageIndices());
      copied.forEach((p) => outDoc.addPage(p));

      if (!stripMeta) {
        if (src.getTitle()) outDoc.setTitle(src.getTitle() || "");
        if (src.getAuthor()) outDoc.setAuthor(src.getAuthor() || "");
      } else {
        outDoc.setTitle("");
        outDoc.setAuthor("");
        outDoc.setSubject("");
        outDoc.setKeywords([]);
        outDoc.setCreator("");
        outDoc.setProducer("");
      }
      if (flattenTitle) outDoc.setTitle(f.name.replace(/\.pdf$/i, ""));

      const bytes = await outDoc.save({ useObjectStreams: true, addDefaultPage: false });
      if (result?.url) URL.revokeObjectURL(result.url);
      setResult({
        name: f.name,
        orig: f.size,
        next: bytes.byteLength,
        pages: copied.length,
        url: URL.createObjectURL(new Blob([bytes as BlobPart], { type: "application/pdf" })),
      });
    } catch (e) {
      setError(`Could not compress PDF: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  };

  const nextKb = result ? result.next / 1024 : 0;
  const origKb = result ? result.orig / 1024 : 0;
  const deltaPct = result && result.orig > 0 ? Math.round(((result.orig - result.next) / result.orig) * 100) : 0;
  const fits = result ? nextKb <= targetKb : false;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Target Portal Limit
          <select value={targetKb} onChange={(e) => setTargetKb(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
            {LIMITS.map((l) => <option key={l.kb} value={l.kb}>{l.label}</option>)}
          </select>
        </label>
        <label className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 self-end pb-1.5">
          <input type="checkbox" checked={stripMeta} onChange={(e) => setStripMeta(e.target.checked)} className="accent-emerald-500" />
          Strip bloat metadata & creator tags
        </label>
        <label className="flex items-center gap-2 text-xs text-zinc-700 dark:text-zinc-300 self-end pb-1.5">
          <input type="checkbox" checked={flattenTitle} onChange={(e) => setFlattenTitle(e.target.checked)} className="accent-emerald-500" />
          Keep clean filename as PDF title
        </label>
      </div>

      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{busy ? "Compressing & rebuilding xref..." : "Drop your Resume PDF to optimize & strip bloat"}</p>
        <p className="mt-1 text-xs text-zinc-500">Preserves crisp selectable ATS text — zero rasterization.</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {error && <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">{error}</div>}

      {result && (
        <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
          <div className="grid gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3"><p className="text-[10px] text-zinc-500">Original</p><p className="font-mono text-base font-bold text-zinc-800 dark:text-zinc-200">{origKb.toFixed(1)} KB</p></div>
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3"><p className="text-[10px] text-emerald-700 dark:text-emerald-300">Optimized</p><p className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">{nextKb.toFixed(1)} KB</p></div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3"><p className="text-[10px] text-zinc-500">Savings</p><p className="font-mono text-base font-bold text-emerald-700 dark:text-emerald-300">{deltaPct >= 0 ? `-${deltaPct}%` : `+${Math.abs(deltaPct)}%`}</p></div>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3"><p className="text-[10px] text-zinc-500">Pages</p><p className="font-mono text-base font-bold text-zinc-800 dark:text-zinc-200">{result.pages}</p></div>
          </div>

          <div className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs ${fits ? "border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300" : "border border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300"}`}>
            {fits ? <CheckCircle2 className="h-4 w-4 shrink-0" /> : <AlertTriangle className="h-4 w-4 shrink-0" />}
            {fits
              ? `Passes your ${targetKb} KB portal limit (${nextKb.toFixed(1)} KB) with selectable ATS text intact.`
              : `Still ${nextKb.toFixed(1)} KB (above ${targetKb} KB). If your resume contains embedded photos/fonts, re-export via Toolr "Resume to Vector PDF" for tiny (~15 KB) ATS PDFs.`}
          </div>

          <div className="flex justify-end">
            <a href={result.url} download={`compressed-${result.name}`} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download Compressed Resume
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
