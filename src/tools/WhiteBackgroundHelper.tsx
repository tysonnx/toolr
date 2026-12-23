"use client";
import { useEffect, useRef, useState } from "react";
import { Download, Pipette, RotateCcw, Upload } from "lucide-react";

function rgbToHex(r: number, g: number, b: number) {
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

function sampleCornerColor(img: HTMLImageElement): string {
  const c = document.createElement("canvas");
  c.width = Math.min(64, img.width);
  c.height = Math.min(64, img.height);
  const ctx = c.getContext("2d");
  if (!ctx) return "#ffffff";
  ctx.drawImage(img, 0, 0, c.width, c.height);
  const corners = [
    [0, 0],
    [c.width - 1, 0],
    [0, c.height - 1],
    [c.width - 1, c.height - 1],
  ];
  let r = 0;
  let g = 0;
  let b = 0;
  for (const [x, y] of corners) {
    const px = ctx.getImageData(x, y, 1, 1).data;
    r += px[0];
    g += px[1];
    b += px[2];
  }
  return rgbToHex(Math.round(r / 4), Math.round(g / 4), Math.round(b / 4));
}

export default function WhiteBackgroundHelper() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("");
  const [targetHex, setTargetHex] = useState("#ffffff");
  const [mode, setMode] = useState<"flood" | "global">("flood");
  const [tolerance, setTolerance] = useState(38);
  const [feather, setFeather] = useState(14);
  const [replaceBg, setReplaceBg] = useState<"transparent" | "white" | "black" | "custom">("transparent");
  const [customBg, setCustomBg] = useState("#ffffff");
  const [picking, setPicking] = useState(false);
  const [showOriginal, setShowOriginal] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined) => {
    if (!f) return;
    const url = URL.createObjectURL(f);
    const img = new Image();
    img.onload = () => {
      setTargetHex(sampleCornerColor(img));
      setImgEl(img);
      setFileName(f.name);
      setShowOriginal(false);
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgEl) return;
    const w = imgEl.width;
    const h = imgEl.height;
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(imgEl, 0, 0);
    if (showOriginal) return;

    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const tr = parseInt(targetHex.slice(1, 3), 16);
    const tg = parseInt(targetHex.slice(3, 5), 16);
    const tb = parseInt(targetHex.slice(5, 7), 16);

    const colorDist = (idx: number) => {
      const dr = d[idx] - tr;
      const dg = d[idx + 1] - tg;
      const db = d[idx + 2] - tb;
      return Math.sqrt(dr * dr + dg * dg + db * db);
    };

    if (mode === "global") {
      for (let i = 0; i < d.length; i += 4) {
        const dist = colorDist(i);
        if (dist <= tolerance) d[i + 3] = 0;
        else if (feather > 0 && dist < tolerance + feather) {
          d[i + 3] = Math.round(((dist - tolerance) / feather) * d[i + 3]);
        }
      }
    } else {
      const total = w * h;
      const visited = new Uint8Array(total);
      const removed = new Uint8Array(total);
      const queue = new Int32Array(total);
      let head = 0;
      let tail = 0;

      const tryPush = (x: number, y: number) => {
        const p = y * w + x;
        if (visited[p]) return;
        visited[p] = 1;
        if (colorDist(p * 4) <= tolerance + feather) {
          queue[tail++] = p;
        }
      };

      for (let x = 0; x < w; x++) {
        tryPush(x, 0);
        tryPush(x, h - 1);
      }
      for (let y = 1; y < h - 1; y++) {
        tryPush(0, y);
        tryPush(w - 1, y);
      }

      while (head < tail) {
        const p = queue[head++];
        removed[p] = 1;
        const x = p % w;
        const y = (p - x) / w;
        if (x > 0) tryPush(x - 1, y);
        if (x + 1 < w) tryPush(x + 1, y);
        if (y > 0) tryPush(x, y - 1);
        if (y + 1 < h) tryPush(x, y + 1);
      }

      for (let p = 0; p < total; p++) {
        if (!removed[p]) continue;
        const idx = p * 4;
        const dist = colorDist(idx);
        if (dist <= tolerance) d[idx + 3] = 0;
        else if (feather > 0) {
          d[idx + 3] = Math.round(((dist - tolerance) / feather) * d[idx + 3]);
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);

    if (replaceBg !== "transparent") {
      const fillHex = replaceBg === "white" ? "#ffffff" : replaceBg === "black" ? "#09090b" : customBg;
      ctx.globalCompositeOperation = "destination-over";
      ctx.fillStyle = fillHex;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";
    }
  }, [imgEl, targetHex, mode, tolerance, feather, replaceBg, customBg, showOriginal]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!picking || !imgEl || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.min(imgEl.width - 1, Math.max(0, Math.floor(((e.clientX - rect.left) / rect.width) * imgEl.width)));
    const y = Math.min(imgEl.height - 1, Math.max(0, Math.floor(((e.clientY - rect.top) / rect.height) * imgEl.height)));
    const tmp = document.createElement("canvas");
    tmp.width = imgEl.width;
    tmp.height = imgEl.height;
    const tctx = tmp.getContext("2d");
    if (!tctx) return;
    tctx.drawImage(imgEl, 0, 0);
    const px = tctx.getImageData(x, y, 1, 1).data;
    setTargetHex(rgbToHex(px[0], px[1], px[2]));
    setPicking(false);
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas || !imgEl) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      const base = fileName.replace(/\.[^.]+$/, "") || "image";
      a.download = `${base}-no-bg.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-600"
      >
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
          {fileName ? `${fileName} — click to replace` : "Upload an image to remove its background"}
        </p>
        <p className="mt-1 text-xs text-zinc-500">
          Auto-detects corner color and removes edge-connected background while protecting inner details.
        </p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {imgEl && (
        <>
          <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              <span>Removal Mode</span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setMode("flood")}
                  className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs ${mode === "flood" ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"}`}
                >
                  Smart Edge
                </button>
                <button
                  type="button"
                  onClick={() => setMode("global")}
                  className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs ${mode === "global" ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"}`}
                >
                  Global Color
                </button>
              </div>
            </div>

            <div className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              <span>Target Color ({targetHex})</span>
              <div className="flex gap-1.5">
                <input type="color" value={targetHex} onChange={(e) => setTargetHex(e.target.value)} className="h-9 w-12 cursor-pointer rounded border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950" />
                <button
                  type="button"
                  onClick={() => setPicking((v) => !v)}
                  className={`inline-flex flex-1 items-center justify-center gap-1 rounded-lg px-2.5 py-1.5 text-xs ${picking ? "bg-emerald-600 font-medium text-white" : "border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950"}`}
                >
                  <Pipette className="h-3.5 w-3.5" /> {picking ? "Click image" : "Pick"}
                </button>
              </div>
            </div>

            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Tolerance ({tolerance})
              <input type="range" min={5} max={180} value={tolerance} onChange={(e) => setTolerance(Number(e.target.value))} className="mt-2 w-full accent-zinc-900 dark:accent-zinc-100" />
            </label>

            <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              Edge Feather ({feather})
              <input type="range" min={0} max={80} value={feather} onChange={(e) => setFeather(Number(e.target.value))} className="mt-2 w-full accent-zinc-900 dark:accent-zinc-100" />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={replaceBg}
              onChange={(e) => setReplaceBg(e.target.value as typeof replaceBg)}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
            >
              <option value="transparent">Transparent PNG</option>
              <option value="white">White Background</option>
              <option value="black">Dark Background</option>
              <option value="custom">Custom Color</option>
            </select>
            {replaceBg === "custom" && (
              <input type="color" value={customBg} onChange={(e) => setCustomBg(e.target.value)} className="h-9 w-10 rounded border border-zinc-200 dark:border-zinc-800" />
            )}
            <button
              type="button"
              onClick={() => setShowOriginal((v) => !v)}
              className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {showOriginal ? "Show Removed" : "Show Original"}
            </button>
            <button
              type="button"
              onClick={() => {
                setTargetHex(sampleCornerColor(imgEl));
                setTolerance(38);
                setFeather(14);
                setMode("flood");
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
            <button
              type="button"
              onClick={download}
              className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
            >
              <Download className="h-3.5 w-3.5" /> Download PNG
            </button>
          </div>

          <div className="flex justify-center overflow-auto rounded-xl border border-zinc-200 bg-[repeating-conic-gradient(#e4e4e7_0%_25%,#ffffff_0%_50%)] bg-[length:20px_20px] p-6 dark:border-zinc-800 dark:bg-[repeating-conic-gradient(#27272a_0%_25%,#18181b_0%_50%)]">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className={`max-h-[28rem] w-auto rounded ${picking ? "cursor-crosshair" : ""}`}
            />
          </div>
        </>
      )}
    </div>
  );
}
