"use client";
import { useRef, useState } from "react";
import { Download, Eraser } from "lucide-react";

export default function SignaturePad() {
  const [color, setColor] = useState("#111827");
  const [size, setSize] = useState(3);
  const [bgWhite, setBgWhite] = useState(false);
  const [drawing, setDrawing] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * e.currentTarget.width,
      y: ((e.clientY - r.top) / r.height) * e.currentTarget.height,
    };
  };

  const down = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
    ctx.strokeStyle = color;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    setDrawing(true);
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const clear = () => {
    const c = canvasRef.current;
    c?.getContext("2d")?.clearRect(0, 0, c.width, c.height);
  };

  const download = () => {
    const src = canvasRef.current;
    if (!src) return;
    const out = document.createElement("canvas");
    out.width = src.width;
    out.height = src.height;
    const ctx = out.getContext("2d");
    if (!ctx) return;
    if (bgWhite) {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, out.width, out.height);
    }
    ctx.drawImage(src, 0, 0);
    const a = document.createElement("a");
    a.href = out.toDataURL("image/png");
    a.download = "signature.png";
    a.click();
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-xs text-zinc-700 dark:text-zinc-300">
        <label className="flex items-center gap-2">Ink Color<input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-7 w-9 rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" /></label>
        <label className="flex items-center gap-2">Stroke ({size}px)<input type="range" min={1} max={10} value={size} onChange={(e) => setSize(Number(e.target.value))} className="accent-emerald-500" /></label>
        <label className="flex items-center gap-1.5"><input type="checkbox" checked={bgWhite} onChange={(e) => setBgWhite(e.target.checked)} className="accent-emerald-500" /> White background</label>
        <div className="ml-auto flex gap-2">
          <button onClick={clear} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300"><Eraser className="h-3.5 w-3.5" /> Clear</button>
          <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Download PNG</button>
        </div>
      </div>
      <canvas
        ref={canvasRef}
        width={900}
        height={300}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={() => setDrawing(false)}
        onPointerLeave={() => setDrawing(false)}
        className="w-full touch-none rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white"
      />
    </div>
  );
}
