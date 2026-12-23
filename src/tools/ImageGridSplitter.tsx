"use client";
import { useRef, useState } from "react";
import JSZip from "jszip";
import { Upload, Download } from "lucide-react";

export default function ImageGridSplitter() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [cols, setCols] = useState(3);
  const [rows, setRows] = useState(3);
  const [tiles, setTiles] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const generateTiles = (img: HTMLImageElement, c: number, r: number) => {
    const tw = Math.floor(img.width / c);
    const th = Math.floor(img.height / r);
    const urls: string[] = [];
    for (let row = 0; row < r; row++) {
      for (let col = 0; col < c; col++) {
        const canvas = document.createElement("canvas");
        canvas.width = tw;
        canvas.height = th;
        const ctx = canvas.getContext("2d");
        if (!ctx) continue;
        ctx.drawImage(img, col * tw, row * th, tw, th, 0, 0, tw, th);
        urls.push(canvas.toDataURL("image/png"));
      }
    }
    setTiles(urls);
  };

  const load = (f: File | undefined) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setImgEl(img);
      generateTiles(img, cols, rows);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const updateGrid = (c: number, r: number) => {
    setCols(c);
    setRows(r);
    if (imgEl) generateTiles(imgEl, c, r);
  };

  const downloadZip = async () => {
    if (tiles.length === 0) return;
    setBusy(true);
    try {
      const zip = new JSZip();
      tiles.forEach((dataUrl, idx) => {
        const base64 = dataUrl.split(",")[1];
        zip.file(`tile-${String(idx + 1).padStart(2, "0")}.png`, base64, { base64: true });
      });
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `grid-${cols}x${rows}.zip`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{imgEl ? "Image loaded — click to replace" : "Upload photo to split into Instagram grid tiles"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {tiles.length > 0 && (
        <>
          <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              Columns ({cols})
              <input type="range" min={1} max={6} value={cols} onChange={(e) => updateGrid(Number(e.target.value), rows)} className="accent-emerald-500" />
            </label>
            <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              Rows ({rows})
              <input type="range" min={1} max={6} value={rows} onChange={(e) => updateGrid(cols, Number(e.target.value))} className="accent-emerald-500" />
            </label>
            <button onClick={() => updateGrid(3, 3)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              3×3 IG Grid
            </button>
            <button onClick={downloadZip} disabled={busy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> {busy ? "Zipping..." : `Download ${tiles.length} Tiles (.zip)`}
            </button>
          </div>

          <div
            className="grid gap-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {tiles.map((src, i) => (
              <div key={i} className="relative overflow-hidden rounded border border-zinc-200 dark:border-zinc-800">
                <img src={src} alt={`Tile ${i + 1}`} className="block w-full" />
                <span className="absolute top-1 left-1 rounded bg-zinc-50/80 dark:bg-zinc-950/80 px-1.5 py-0.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                  {i + 1}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
