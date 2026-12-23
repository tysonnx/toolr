"use client";
import { useRef, useState } from "react";
import { Upload, RotateCw, FlipHorizontal, FlipVertical, Download } from "lucide-react";

export default function ImageRotateFlip() {
  const [file, setFile] = useState<File | null>(null);
  const [angle, setAngle] = useState(0);
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadFile = (f: File | undefined) => {
    if (!f) return;
    if (preview) URL.revokeObjectURL(preview);
    setFile(f);
    setAngle(0);
    setFlipH(false);
    setFlipV(false);
    setPreview(URL.createObjectURL(f));
  };

  const download = () => {
    if (!preview || !file) return;
    const img = new Image();
    img.onload = () => {
      const swap = Math.abs(angle % 180) === 90;
      const canvas = document.createElement("canvas");
      canvas.width = swap ? img.height : img.width;
      canvas.height = swap ? img.width : img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate((angle * Math.PI) / 180);
      ctx.scale(flipH ? -1 : 1, flipV ? -1 : 1);
      ctx.drawImage(img, -img.width / 2, -img.height / 2);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `transformed-${file.name}`;
        a.click();
        URL.revokeObjectURL(url);
      }, file.type || "image/png");
    };
    img.src = preview;
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {file ? file.name : "Drop an image or click to browse"}
        </p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])} />
      </div>

      {preview && (
        <>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setAngle((a) => (a + 90) % 360)} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              <RotateCw className="h-3.5 w-3.5" /> Rotate 90° ({angle}°)
            </button>
            <button onClick={() => setFlipH((v) => !v)} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs ${flipH ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950 font-semibold" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200"}`}>
              <FlipHorizontal className="h-3.5 w-3.5" /> Flip H
            </button>
            <button onClick={() => setFlipV((v) => !v)} className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs ${flipV ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950 font-semibold" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200"}`}>
              <FlipVertical className="h-3.5 w-3.5" /> Flip V
            </button>
            <button onClick={download} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download
            </button>
          </div>
          <div className="flex justify-center overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
            <img
              src={preview}
              alt="Preview"
              style={{ transform: `rotate(${angle}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})` }}
              className="max-h-72 object-contain transition-transform"
            />
          </div>
        </>
      )}
    </div>
  );
}