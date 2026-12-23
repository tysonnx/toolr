"use client";
import { useRef, useState } from "react";
import { Upload, Check } from "lucide-react";

function toHex(n: number) {
  return n.toString(16).padStart(2, "0");
}

export default function ColorPaletteExtractor() {
  const [preview, setPreview] = useState<string | null>(null);
  const [palette, setPalette] = useState<{ hex: string; pct: number }[]>([]);
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const extract = (img: HTMLImageElement) => {
    const canvas = document.createElement("canvas");
    const size = 80;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(img, 0, 0, size, size);
    const data = ctx.getImageData(0, 0, size, size).data;
    const buckets = new Map<string, { r: number; g: number; b: number; count: number }>();
    let total = 0;

    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      const qr = Math.round(data[i] / 32) * 32;
      const qg = Math.round(data[i + 1] / 32) * 32;
      const qb = Math.round(data[i + 2] / 32) * 32;
      const key = `${qr},${qg},${qb}`;
      const existing = buckets.get(key);
      if (existing) {
        existing.r += data[i];
        existing.g += data[i + 1];
        existing.b += data[i + 2];
        existing.count++;
      } else {
        buckets.set(key, { r: data[i], g: data[i + 1], b: data[i + 2], count: 1 });
      }
      total++;
    }

    const top = Array.from(buckets.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 8)
      .map((b) => ({
        hex: `#${toHex(Math.round(b.r / b.count))}${toHex(Math.round(b.g / b.count))}${toHex(Math.round(b.b / b.count))}`,
        pct: total ? Math.round((b.count / total) * 100) : 0,
      }));
    setPalette(top);
  };

  const load = (f: File | undefined) => {
    if (!f) return;
    if (preview) URL.revokeObjectURL(preview);
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => extract(img);
    img.src = url;
    setPreview(url);
  };

  const copy = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setCopied(hex);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{preview ? "Click to choose another image" : "Upload an image to extract dominant colors"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {preview && (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
            <img src={preview} alt="Source" className="max-h-72 rounded object-contain" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {palette.map((c) => (
              <button
                key={c.hex}
                onClick={() => copy(c.hex)}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3 text-left transition hover:border-emerald-500/50"
              >
                <span className="h-10 w-10 shrink-0 rounded-lg border border-zinc-300 dark:border-zinc-700" style={{ backgroundColor: c.hex }} />
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">{c.hex.toUpperCase()}</p>
                  <p className="text-[11px] text-zinc-500">
                    {copied === c.hex ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <Check className="h-3 w-3" /> Copied
                      </span>
                    ) : (
                      `~${c.pct}% share`
                    )}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
