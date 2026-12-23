"use client";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";

export default function ImageCompareSlider() {
  const [beforeUrl, setBeforeUrl] = useState<string | null>(null);
  const [afterUrl, setAfterUrl] = useState<string | null>(null);
  const [split, setSplit] = useState(50);
  const refA = useRef<HTMLInputElement>(null);
  const refB = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined, side: "before" | "after") => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    if (side === "before") {
      if (beforeUrl) URL.revokeObjectURL(beforeUrl);
      setBeforeUrl(url);
    } else {
      if (afterUrl) URL.revokeObjectURL(afterUrl);
      setAfterUrl(url);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <button onClick={() => refA.current?.click()} className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5 text-center hover:border-emerald-500/50">
          <Upload className="mx-auto mb-1.5 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">{beforeUrl ? "Before image loaded" : "Upload Before Image"}</p>
          <input ref={refA} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0], "before")} />
        </button>
        <button onClick={() => refB.current?.click()} className="rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5 text-center hover:border-emerald-500/50">
          <Upload className="mx-auto mb-1.5 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">{afterUrl ? "After image loaded" : "Upload After Image"}</p>
          <input ref={refB} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0], "after")} />
        </button>
      </div>

      {beforeUrl && afterUrl && (
        <div className="space-y-3">
          <div className="relative mx-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 select-none">
            <img src={afterUrl} alt="After" className="block max-h-[28rem] w-full object-contain" />
            <div
              className="pointer-events-none absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              <img src={beforeUrl} alt="Before" className="block max-h-[28rem] w-full object-contain" />
            </div>
            <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-emerald-400" style={{ left: `${split}%` }}>
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-emerald-300 bg-white dark:bg-zinc-950 px-2 py-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                ⇄
              </span>
            </div>
            <span className="absolute top-3 left-3 rounded bg-zinc-50/80 dark:bg-zinc-950/80 px-2 py-0.5 text-[10px] font-semibold text-zinc-800 dark:text-zinc-200">BEFORE</span>
            <span className="absolute top-3 right-3 rounded bg-zinc-50/80 dark:bg-zinc-950/80 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">AFTER</span>
          </div>
          <label className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-4 py-3 text-xs text-zinc-600 dark:text-zinc-400">
            Split Position ({split}%)
            <input type="range" min={0} max={100} value={split} onChange={(e) => setSplit(Number(e.target.value))} className="flex-1 accent-emerald-500" />
          </label>
        </div>
      )}
    </div>
  );
}
