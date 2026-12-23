"use client";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";

function gcd(a: number, b: number): number { return b === 0 ? a : gcd(b, a % b); }

export default function ImageMetadataViewer() {
  const [info, setInfo] = useState<[string, string][]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      const d = gcd(img.width, img.height);
      const mp = ((img.width * img.height) / 1e6).toFixed(2);
      setInfo([
        ["File Name", f.name],
        ["MIME Type", f.type || "unknown"],
        ["File Size", `${(f.size / 1024).toFixed(1)} KB (${f.size.toLocaleString()} B)`],
        ["Dimensions", `${img.width} × ${img.height} px`],
        ["Aspect Ratio", `${img.width / d}:${img.height / d}`],
        ["Megapixels", `${mp} MP`],
      ]);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Select an image to inspect dimensions, aspect ratio, and megapixels</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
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
