"use client";
import { useRef, useState } from "react";
import { Upload, Copy, Check } from "lucide-react";

export default function ImageColorPicker() {
  const [picked, setPicked] = useState("#10b981");
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadFile = (f: File | undefined) => {
    if (!f) return;
    const img = new Image();
    const url = URL.createObjectURL(f);
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const maxW = 640;
      const scale = Math.min(1, maxW / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      canvas.getContext("2d")?.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const sample = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = Math.floor(((e.clientX - rect.left) / rect.width) * canvas.width);
    const y = Math.floor(((e.clientY - rect.top) / rect.height) * canvas.height);
    const pixel = canvas.getContext("2d")?.getImageData(x, y, 1, 1).data;
    if (!pixel) return;
    const hex = `#${[pixel[0], pixel[1], pixel[2]].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
    setPicked(hex.toUpperCase());
  };

  const copy = async () => {
    await navigator.clipboard.writeText(picked);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <button onClick={() => inputRef.current?.click()} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Upload className="h-3.5 w-3.5" /> Load Image
        </button>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])} />
        <div className="ml-auto flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5">
          <span className="h-5 w-5 rounded-md border border-zinc-300 dark:border-zinc-700" style={{ backgroundColor: picked }} />
          <code className="font-mono text-xs text-zinc-900 dark:text-zinc-100">{picked}</code>
          <button onClick={copy} className="text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400">
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
      <div className="flex justify-center overflow-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
        <canvas ref={canvasRef} onClick={sample} className="cursor-crosshair rounded-lg" />
      </div>
    </div>
  );
}