"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Eraser, Shield, Undo2, Upload } from "lucide-react";
import { consumePendingFile } from "@/lib/pipeline";

type MaskMode = "blur" | "pixelate" | "blackout";

interface RedactBox {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  mode: MaskMode;
}

function makeId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const SENSITIVE_RE =
  /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|(?:\+?\d[\d\s().-]{7,}\d))/;

interface DetectedTextBlock {
  rawValue?: string;
  boundingBox?: { x: number; y: number; width: number; height: number };
}

interface TextDetectorInstance {
  detect: (source: ImageBitmapSource) => Promise<DetectedTextBlock[]>;
}

export default function ShareSafelyBlur() {
  const [imgEl, setImgEl] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState("screenshot");
  const [boxes, setBoxes] = useState<RedactBox[]>([]);
  const [mode, setMode] = useState<MaskMode>("blur");
  const [strength, setStrength] = useState(14);
  const [status, setStatus] = useState("");
  const [drawing, setDrawing] = useState<{
    sx: number;
    sy: number;
    cx: number;
    cy: number;
  } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const loadFile = (file: File | undefined) => {
    if (!file) return;
    setFileName(file.name.replace(/\.[^.]+$/, "") || "screenshot");
    setBoxes([]);
    setStatus("");
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => setImgEl(img);
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    const pending = consumePendingFile();
    if (!pending || !pending.type.startsWith("image/")) return;
    let active = true;
    const baseName = pending.name.replace(/\.[^.]+$/, "") || "screenshot";
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        if (!active) return;
        setFileName(baseName);
        setBoxes([]);
        setStatus("");
        setImgEl(img);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(pending);
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imgEl) return;
    canvas.width = imgEl.naturalWidth;
    canvas.height = imgEl.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imgEl, 0, 0);

    const allBoxes = drawing
      ? [
          ...boxes,
          {
            id: "preview",
            x: Math.min(drawing.sx, drawing.cx),
            y: Math.min(drawing.sy, drawing.cy),
            w: Math.abs(drawing.cx - drawing.sx),
            h: Math.abs(drawing.cy - drawing.sy),
            mode,
          },
        ]
      : boxes;

    for (const b of allBoxes) {
      if (b.w < 2 || b.h < 2) continue;
      if (b.mode === "blackout") {
        ctx.fillStyle = "#09090b";
        ctx.fillRect(b.x, b.y, b.w, b.h);
      } else if (b.mode === "pixelate") {
        const block = Math.max(4, Math.round(strength));
        const off = document.createElement("canvas");
        off.width = Math.max(1, Math.round(b.w / block));
        off.height = Math.max(1, Math.round(b.h / block));
        const octx = off.getContext("2d");
        if (octx) {
          octx.drawImage(imgEl, b.x, b.y, b.w, b.h, 0, 0, off.width, off.height);
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(off, 0, 0, off.width, off.height, b.x, b.y, b.w, b.h);
          ctx.imageSmoothingEnabled = true;
        }
      } else {
        ctx.save();
        ctx.beginPath();
        ctx.rect(b.x, b.y, b.w, b.h);
        ctx.clip();
        ctx.filter = `blur(${strength}px)`;
        ctx.drawImage(imgEl, 0, 0);
        ctx.restore();
      }

      if (b.id === "preview") {
        ctx.save();
        ctx.strokeStyle = "#f5f5f4";
        ctx.setLineDash([6, 4]);
        ctx.lineWidth = Math.max(2, canvas.width / 450);
        ctx.strokeRect(b.x, b.y, b.w, b.h);
        ctx.restore();
      }
    }
  }, [imgEl, boxes, drawing, mode, strength]);

  const toCanvasCoords = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handleAutoDetect = async () => {
    if (!imgEl) return;
    const ctor = (globalThis as unknown as { TextDetector?: new () => TextDetectorInstance })
      .TextDetector;
    if (!ctor) {
      setStatus(
        "Native TextDetector API is not available in this browser. Drag directly on the image to blur emails, phone numbers, cards, or faces."
      );
      return;
    }

    try {
      const detector = new ctor();
      const blocks = await detector.detect(imgEl);
      const found: RedactBox[] = [];
      for (const blk of blocks) {
        if (!blk.rawValue || !blk.boundingBox) continue;
        if (SENSITIVE_RE.test(blk.rawValue)) {
          const pad = 6;
          found.push({
            id: makeId(),
            x: Math.max(0, blk.boundingBox.x - pad),
            y: Math.max(0, blk.boundingBox.y - pad),
            w: blk.boundingBox.width + pad * 2,
            h: blk.boundingBox.height + pad * 2,
            mode,
          });
        }
      }
      if (found.length === 0) {
        setStatus("No email/phone/card patterns detected. Drag boxes manually to redact.");
      } else {
        setBoxes((prev) => [...prev, ...found]);
        setStatus(`Masked ${found.length} sensitive region${found.length === 1 ? "" : "s"}.`);
      }
    } catch {
      setStatus("Auto-detection could not run on this image. Drag boxes manually instead.");
    }
  };

  const download = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${fileName}-safe.png`;
      a.click();
      URL.revokeObjectURL(url);
    }, "image/png");
  };

  return (
    <div className="space-y-5">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-stone-300 bg-stone-100/70 p-6 text-center transition hover:border-stone-500 dark:border-white/[0.14] dark:bg-[#18181b] dark:hover:border-white/[0.3]"
      >
        <Upload className="mx-auto mb-2 h-5 w-5 text-stone-500 dark:text-zinc-400" />
        <p className="text-sm font-medium text-stone-800 dark:text-zinc-200">
          {imgEl ? `Loaded: ${fileName} — click to replace` : "Upload screenshot or photo"}
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
          Drag boxes over faces, emails, phone numbers, or card details. Exports as {fileName}-safe.png.
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => loadFile(e.target.files?.[0])}
        />
      </div>

      {imgEl && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-3.5 dark:border-white/[0.08] dark:bg-[#18181b]">
            <div className="flex flex-wrap items-center gap-2">
              {(["blur", "pixelate", "blackout"] as MaskMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition ${
                    mode === m
                      ? "border-stone-900 bg-stone-900 text-stone-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                      : "border-stone-200 bg-white text-stone-600 hover:border-stone-400 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
                  }`}
                >
                  {m}
                </button>
              ))}

              {mode !== "blackout" && (
                <label className="ml-2 inline-flex items-center gap-2 text-xs text-stone-600 dark:text-zinc-400">
                  <span>Strength</span>
                  <input
                    type="range"
                    min={4}
                    max={36}
                    value={strength}
                    onChange={(e) => setStrength(Number(e.target.value))}
                    className="w-24 accent-stone-800 dark:accent-zinc-200"
                  />
                </label>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAutoDetect}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-800 transition hover:border-stone-500 dark:border-white/[0.12] dark:bg-[#111113] dark:text-zinc-200 dark:hover:border-white/[0.28]"
              >
                <Shield className="h-3.5 w-3.5" /> Auto-detect text
              </button>
              <button
                type="button"
                disabled={boxes.length === 0}
                onClick={() => setBoxes((prev) => prev.slice(0, -1))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
              >
                <Undo2 className="h-3.5 w-3.5" /> Undo
              </button>
              <button
                type="button"
                disabled={boxes.length === 0}
                onClick={() => setBoxes([])}
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
              >
                <Eraser className="h-3.5 w-3.5" /> Clear
              </button>
              <button
                type="button"
                onClick={download}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-1.5 text-xs font-medium text-stone-50 transition hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <Download className="h-3.5 w-3.5" /> Export PNG
              </button>
            </div>
          </div>

          {status && (
            <p className="rounded-xl border border-stone-200 bg-stone-100 px-3.5 py-2 text-xs text-stone-700 dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-300">
              {status}
            </p>
          )}

          <div className="flex justify-center overflow-hidden rounded-2xl border border-stone-200 bg-[#fafaf8] p-3 dark:border-white/[0.08] dark:bg-[#18181b]">
            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                const pt = toCanvasCoords(e.clientX, e.clientY);
                e.currentTarget.setPointerCapture(e.pointerId);
                setDrawing({ sx: pt.x, sy: pt.y, cx: pt.x, cy: pt.y });
              }}
              onPointerMove={(e) => {
                if (!drawing) return;
                const pt = toCanvasCoords(e.clientX, e.clientY);
                setDrawing({ ...drawing, cx: pt.x, cy: pt.y });
              }}
              onPointerUp={() => {
                if (!drawing) return;
                const w = Math.abs(drawing.cx - drawing.sx);
                const h = Math.abs(drawing.cy - drawing.sy);
                if (w >= 4 && h >= 4) {
                  setBoxes((prev) => [
                    ...prev,
                    {
                      id: makeId(),
                      x: Math.min(drawing.sx, drawing.cx),
                      y: Math.min(drawing.sy, drawing.cy),
                      w,
                      h,
                      mode,
                    },
                  ]);
                }
                setDrawing(null);
              }}
              className="max-h-[34rem] w-auto max-w-full cursor-crosshair touch-none rounded-lg"
            />
          </div>
          <p className="text-xs text-stone-500 dark:text-zinc-400">
            {boxes.length} masked region{boxes.length === 1 ? "" : "s"} · Original file is never modified.
          </p>
        </>
      )}
    </div>
  );
}
