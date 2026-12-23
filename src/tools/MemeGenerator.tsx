"use client";
import { useEffect, useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

export default function MemeGenerator() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [topText, setTopText] = useState("WHEN YOUR BUILD PASSES");
  const [bottomText, setBottomText] = useState("ON THE FIRST TRY");
  const [fontSize, setFontSize] = useState(52);
  const [color, setColor] = useState("#ffffff");
  const [stroke, setStroke] = useState("#000000");
  const [uppercase, setUppercase] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadFile = (f: File | undefined) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setImgEl(img);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = imgEl ? imgEl.width : 800;
    const h = imgEl ? imgEl.height : 500;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (imgEl) {
      ctx.drawImage(imgEl, 0, 0);
    } else {
      ctx.fillStyle = "#18181b";
      ctx.fillRect(0, 0, w, h);
    }

    const scale = Math.max(0.5, w / 800);
    const fs = Math.round(fontSize * scale);
    ctx.font = `900 ${fs}px Impact, "Arial Black", sans-serif`;
    ctx.textAlign = "center";
    ctx.fillStyle = color;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = Math.max(2, fs / 12);
    ctx.lineJoin = "round";

    const drawWrapped = (text: string, y: number, fromBottom: boolean) => {
      const content = uppercase ? text.toUpperCase() : text;
      const maxWidth = w * 0.92;
      const words = content.split(/\s+/);
      const lines: string[] = [];
      let cur = "";
      for (const word of words) {
        const test = cur ? `${cur} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && cur) {
          lines.push(cur);
          cur = word;
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
      const lh = fs * 1.1;
      lines.forEach((line, i) => {
        const ly = fromBottom ? y - (lines.length - 1 - i) * lh : y + i * lh;
        ctx.strokeText(line, w / 2, ly);
        ctx.fillText(line, w / 2, ly);
      });
    };

    ctx.textBaseline = "top";
    if (topText) drawWrapped(topText, fs * 0.35, false);
    ctx.textBaseline = "bottom";
    if (bottomText) drawWrapped(bottomText, h - fs * 0.35, true);
  }, [imgEl, topText, bottomText, fontSize, color, stroke, uppercase]);

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "toolr-meme.png";
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-1.5 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
        <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">Click to upload a meme template (or edit the blank canvas)</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => loadFile(e.target.files?.[0])} />
      </div>

      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Top Text
          <input value={topText} onChange={(e) => setTopText(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Bottom Text
          <input value={bottomText} onChange={(e) => setBottomText(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Font Size ({fontSize}px)
          <input type="range" min={20} max={96} value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-600 dark:text-zinc-400">
          <label className="flex items-center gap-1.5">
            Fill <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-7 w-9 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />
          </label>
          <label className="flex items-center gap-1.5">
            Stroke <input type="color" value={stroke} onChange={(e) => setStroke(e.target.value)} className="h-7 w-9 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />
          </label>
          <label className="flex items-center gap-1.5">
            <input type="checkbox" checked={uppercase} onChange={(e) => setUppercase(e.target.checked)} className="accent-emerald-500" />
            UPPERCASE
          </label>
        </div>
      </div>

      <div className="flex justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
        <canvas ref={canvasRef} className="max-h-[28rem] w-auto rounded" />
      </div>

      <div className="flex justify-end">
        <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Download className="h-3.5 w-3.5" /> Download Meme PNG
        </button>
      </div>
    </div>
  );
}
