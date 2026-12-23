"use client";
import { useRef, useState } from "react";
import { Upload, Download, Crop } from "lucide-react";

const RATIOS = [
  { label: "Free", value: 0 },
  { label: "1:1", value: 1 },
  { label: "16:9", value: 16 / 9 },
  { label: "4:3", value: 4 / 3 },
  { label: "9:16", value: 9 / 16 },
];

export default function ImageCropper() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [nat, setNat] = useState({ w: 0, h: 0 });
  const [xPct, setXPct] = useState(10);
  const [yPct, setYPct] = useState(10);
  const [wPct, setWPct] = useState(80);
  const [hPct, setHPct] = useState(80);
  const [ratio, setRatio] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadFile = (f: File | undefined) => {
    if (!f) return;
    if (preview) URL.revokeObjectURL(preview);
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setNat({ w: img.width, h: img.height });
      setXPct(10);
      setYPct(10);
      setWPct(80);
      setHPct(80);
    };
    img.src = url;
    setFile(f);
    setPreview(url);
  };

  const applyRatio = (r: number) => {
    setRatio(r);
    if (!r || !nat.w || !nat.h) return;
    const cw = Math.min(nat.w, nat.h * r);
    const ch = cw / r;
    const wp = Math.round((cw / nat.w) * 100);
    const hp = Math.round((ch / nat.h) * 100);
    setWPct(Math.max(10, wp));
    setHPct(Math.max(10, hp));
    setXPct(Math.round((100 - wp) / 2));
    setYPct(Math.round((100 - hp) / 2));
  };

  const download = () => {
    if (!preview || !file || !nat.w) return;
    const img = new Image();
    img.onload = () => {
      const sx = Math.round((xPct / 100) * img.width);
      const sy = Math.round((yPct / 100) * img.height);
      const sw = Math.max(1, Math.round((wPct / 100) * img.width));
      const sh = Math.max(1, Math.round((hPct / 100) * img.height));
      const clampedW = Math.min(sw, img.width - sx);
      const clampedH = Math.min(sh, img.height - sy);
      const canvas = document.createElement("canvas");
      canvas.width = clampedW;
      canvas.height = clampedH;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.drawImage(img, sx, sy, clampedW, clampedH, 0, 0, clampedW, clampedH);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `cropped-${file.name}`;
        a.click();
        URL.revokeObjectURL(url);
      }, file.type || "image/png");
    };
    img.src = preview;
  };

  const outW = Math.round((wPct / 100) * nat.w);
  const outH = Math.round((hPct / 100) * nat.h);

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {file ? `${file.name} (${nat.w}×${nat.h})` : "Drop an image or click to browse"}
        </p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])} />
      </div>

      {preview && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            {RATIOS.map((r) => (
              <button
                key={r.label}
                onClick={() => applyRatio(r.value)}
                className={`rounded-lg px-3 py-1.5 text-xs ${
                  ratio === r.value
                    ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950"
                    : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                }`}
              >
                {r.label}
              </button>
            ))}
            <span className="ml-auto inline-flex items-center gap-1 text-xs text-zinc-600 dark:text-zinc-400">
              <Crop className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Output: {outW} × {outH} px
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-4">
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              X Offset ({xPct}%)
              <input type="range" min={0} max={Math.max(0, 100 - wPct)} value={xPct} onChange={(e) => setXPct(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Y Offset ({yPct}%)
              <input type="range" min={0} max={Math.max(0, 100 - hPct)} value={yPct} onChange={(e) => setYPct(Number(e.target.value))} className="w-full accent-emerald-500" />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Width ({wPct}%)
              <input
                type="range"
                min={5}
                max={100 - xPct}
                value={wPct}
                onChange={(e) => setWPct(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </label>
            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Height ({hPct}%)
              <input
                type="range"
                min={5}
                max={100 - yPct}
                value={hPct}
                onChange={(e) => setHPct(Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </label>
          </div>

          <div className="flex justify-center overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
            <div className="relative inline-block max-h-96 overflow-hidden">
              <img src={preview} alt="Crop preview" className="block max-h-96 w-auto select-none" />
              <div
                className="pointer-events-none absolute border-2 border-emerald-400 shadow-[0_0_0_9999px_rgba(9,9,11,0.65)]"
                style={{
                  left: `${xPct}%`,
                  top: `${yPct}%`,
                  width: `${wPct}%`,
                  height: `${hPct}%`,
                }}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={download}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
            >
              <Download className="h-3.5 w-3.5" /> Download Cropped Image
            </button>
          </div>
        </>
      )}
    </div>
  );
}
