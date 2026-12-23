"use client";
import { useRef, useState } from "react";
import JSZip from "jszip";
import { PDFDocument } from "pdf-lib";
import { Download, Trash2, Upload } from "lucide-react";

interface CompressedItem {
  id: string;
  name: string;
  outName: string;
  method: string;
  origBytes: number;
  nextBytes: number;
  url: string;
}

function fmtSize(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1048576) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / 1048576).toFixed(2)} MB`;
}

async function compressImage(file: File, quality: number, maxDim: number): Promise<CompressedItem> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("Could not decode image"));
      el.src = url;
    });
    const scale = maxDim > 0 ? Math.min(1, maxDim / Math.max(img.width, img.height)) : 1;
    const w = Math.max(1, Math.round(img.width * scale));
    const h = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    ctx.drawImage(img, 0, 0, w, h);

    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (b) => (b ? resolve(b) : reject(new Error("Encoding failed"))),
        "image/webp",
        quality / 100
      );
    });
    const base = file.name.replace(/\.[^.]+$/, "");
    return {
      id: crypto.randomUUID(),
      name: file.name,
      outName: `${base}-compressed.webp`,
      method: `WebP (${quality}%, ${w}×${h})`,
      origBytes: file.size,
      nextBytes: blob.size,
      url: URL.createObjectURL(blob),
    };
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function compressPdf(file: File): Promise<CompressedItem> {
  const buf = await file.arrayBuffer();
  const src = await PDFDocument.load(buf, { ignoreEncryption: true });
  const rebuilt = await PDFDocument.create();
  const pages = await rebuilt.copyPages(src, src.getPageIndices());
  pages.forEach((p) => rebuilt.addPage(p));
  rebuilt.setTitle("");
  rebuilt.setAuthor("");
  rebuilt.setSubject("");
  rebuilt.setKeywords([]);
  rebuilt.setCreator("");
  rebuilt.setProducer("");
  const out = await rebuilt.save({ useObjectStreams: true, addDefaultPage: false });
  const blob = new Blob([out as BlobPart], { type: "application/pdf" });
  return {
    id: crypto.randomUUID(),
    name: file.name,
    outName: `compressed-${file.name}`,
    method: "PDF object streams + metadata strip",
    origBytes: file.size,
    nextBytes: blob.size,
    url: URL.createObjectURL(blob),
  };
}

async function compressGeneric(file: File, level: number, mode: "zip" | "gzip"): Promise<CompressedItem> {
  if (mode === "gzip" && typeof CompressionStream !== "undefined") {
    const stream = file.stream().pipeThrough(new CompressionStream("gzip"));
    const blob = await new Response(stream).blob();
    return {
      id: crypto.randomUUID(),
      name: file.name,
      outName: `${file.name}.gz`,
      method: "Gzip stream",
      origBytes: file.size,
      nextBytes: blob.size,
      url: URL.createObjectURL(blob),
    };
  }

  const zip = new JSZip();
  zip.file(file.name, await file.arrayBuffer());
  const blob = await zip.generateAsync({
    type: "blob",
    compression: "DEFLATE",
    compressionOptions: { level },
  });
  return {
    id: crypto.randomUUID(),
    name: file.name,
    outName: `${file.name}.zip`,
    method: `ZIP DEFLATE (level ${level})`,
    origBytes: file.size,
    nextBytes: blob.size,
    url: URL.createObjectURL(blob),
  };
}

export default function FileCompressor() {
  const [items, setItems] = useState<CompressedItem[]>([]);
  const [quality, setQuality] = useState(72);
  const [maxDim, setMaxDim] = useState(1920);
  const [archiveMode, setArchiveMode] = useState<"zip" | "gzip">("zip");
  const [level, setLevel] = useState(9);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setBusy(true);
    setError(null);
    const added: CompressedItem[] = [];
    try {
      for (const file of Array.from(fileList)) {
        if (file.type.startsWith("image/") && file.type !== "image/svg+xml") {
          added.push(await compressImage(file, quality, maxDim));
        } else if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
          added.push(await compressPdf(file));
        } else {
          added.push(await compressGeneric(file, level, archiveMode));
        }
      }
      setItems((prev) => [...added, ...prev]);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const clear = () => {
    items.forEach((it) => URL.revokeObjectURL(it.url));
    setItems([]);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-900/50">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Image Quality ({quality}%)
          <input type="range" min={20} max={95} value={quality} onChange={(e) => setQuality(Number(e.target.value))} className="mt-2 w-full accent-zinc-900 dark:accent-zinc-100" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Max Image Side
          <select value={maxDim} onChange={(e) => setMaxDim(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <option value={0}>Keep original</option>
            <option value={1920}>1920 px</option>
            <option value={1280}>1280 px</option>
            <option value={800}>800 px</option>
          </select>
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Other Files Format
          <select value={archiveMode} onChange={(e) => setArchiveMode(e.target.value as "zip" | "gzip")} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            <option value="zip">ZIP (DEFLATE)</option>
            <option value="gzip">Gzip (.gz)</option>
          </select>
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          ZIP Level ({level})
          <input type="range" min={1} max={9} value={level} onChange={(e) => setLevel(Number(e.target.value))} className="mt-2 w-full accent-zinc-900 dark:accent-zinc-100" />
        </label>
      </div>

      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-600"
      >
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {busy ? "Compressing..." : "Drop any file(s) to compress automatically"}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Images → WebP · PDFs → optimized xref + metadata strip · Docs/Text/Other → ZIP or Gzip
        </p>
        <input ref={inputRef} type="file" multiple className="hidden" onChange={(e) => handleFiles(e.target.files)} />
      </div>

      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

      {items.length > 0 && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span>{items.length} file{items.length === 1 ? "" : "s"} compressed</span>
            <button onClick={clear} className="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-200">
              <Trash2 className="h-3.5 w-3.5" /> Clear list
            </button>
          </div>
          {items.map((it) => {
            const pct = it.origBytes > 0 ? Math.round(((it.origBytes - it.nextBytes) / it.origBytes) * 100) : 0;
            return (
              <div key={it.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">{it.name}</p>
                  <p className="text-xs text-zinc-500">
                    {it.method} · <span className="font-mono">{fmtSize(it.origBytes)} → {fmtSize(it.nextBytes)}</span>{" "}
                    <span className={pct >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"}>
                      ({pct >= 0 ? `-${pct}%` : `+${Math.abs(pct)}%`})
                    </span>
                  </p>
                </div>
                <a
                  href={it.url}
                  download={it.outName}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-zinc-900 px-3.5 py-2 text-xs font-medium text-white no-underline dark:bg-zinc-100 dark:text-zinc-950"
                >
                  <Download className="h-3.5 w-3.5" /> Download
                </a>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
