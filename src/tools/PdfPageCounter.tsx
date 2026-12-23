"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload } from "lucide-react";

export default function PdfPageCounter() {
  const [info, setInfo] = useState<[string, string][]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setError(null);
    try {
      const buf = await f.arrayBuffer();
      const doc = await PDFDocument.load(buf, { ignoreEncryption: true });
      const first = doc.getPageCount() > 0 ? doc.getPage(0) : null;
      const size = first ? first.getSize() : null;
      setInfo([
        ["File Name", f.name],
        ["File Size", `${(f.size / 1024).toFixed(1)} KB`],
        ["Page Count", String(doc.getPageCount())],
        ["First Page Size", size ? `${Math.round(size.width)} × ${Math.round(size.height)} pt` : "—"],
        ["First Page Rotation", first ? `${first.getRotation().angle}°` : "—"],
        ["Title", doc.getTitle() || "(none)"],
        ["Author", doc.getAuthor() || "(none)"],
        ["Creator", doc.getCreator() || "(none)"],
        ["Producer", doc.getProducer() || "(none)"],
      ]);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Select a PDF to inspect pages, dimensions, and metadata</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
      {info.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {info.map(([k, v]) => (
            <div key={k} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-[11px] text-zinc-500">{k}</p>
              <p className="mt-1 font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100 break-all">{v}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
