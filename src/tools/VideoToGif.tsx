"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Loader2, Upload } from "lucide-react";
import { loadFfmpeg } from "@/lib/ffmpegClient";
import { consumePendingFile } from "@/lib/pipeline";

function fmtKb(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export default function VideoToGif() {
  const [file, setFile] = useState<File | null>(null);
  const [startSec, setStartSec] = useState(0);
  const [durationSec, setDurationSec] = useState(5);
  const [fps, setFps] = useState(12);
  const [width, setWidth] = useState(480);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [pct, setPct] = useState(0);
  const [error, setError] = useState("");
  const [output, setOutput] = useState<{ url: string; size: number; name: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectFile = (f: File | undefined) => {
    if (!f) return;
    setFile(f);
    setError("");
    setStatus("");
    setPct(0);
    setOutput((prev) => {
      if (prev?.url) URL.revokeObjectURL(prev.url);
      return null;
    });
  };

  useEffect(() => {
    const pending = consumePendingFile();
    if (pending && pending.type.startsWith("video/")) {
      queueMicrotask(() => selectFile(pending));
    }
  }, []);

  useEffect(() => {
    return () => {
      if (output?.url) URL.revokeObjectURL(output.url);
    };
  }, [output]);

  const convert = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    setPct(0);
    setStatus("Loading FFmpeg...");

    try {
      const { ffmpeg, fetchFile } = await loadFfmpeg((msg) => setStatus(msg));
      const onProgress = ({ progress }: { progress: number }) => {
        setPct(Math.max(0, Math.min(100, Math.round(progress * 100))));
      };
      ffmpeg.on("progress", onProgress);

      const ext = file.name.split(".").pop()?.toLowerCase() || "mp4";
      const inName = `input.${ext}`;
      const base = file.name.replace(/\.[^.]+$/, "") || "clip";
      const outFile = "output.gif";

      try {
        await ffmpeg.writeFile(inName, await fetchFile(file));
        setStatus("Converting clip to GIF...");
        await ffmpeg.exec([
          "-ss",
          String(Math.max(0, startSec)),
          "-t",
          String(Math.max(1, durationSec)),
          "-i",
          inName,
          "-vf",
          `fps=${fps},scale=${width}:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse`,
          outFile,
        ]);

        const raw = await ffmpeg.readFile(outFile);
        const bytes = raw instanceof Uint8Array ? new Uint8Array(raw) : new TextEncoder().encode(String(raw));
        const blob = new Blob([bytes.buffer], { type: "image/gif" });

        setOutput((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return {
            url: URL.createObjectURL(blob),
            size: blob.size,
            name: `${base}.gif`,
          };
        });
        setPct(100);
        setStatus("Done");
      } finally {
        ffmpeg.off("progress", onProgress);
        await ffmpeg.deleteFile(inName).catch(() => undefined);
        await ffmpeg.deleteFile(outFile).catch(() => undefined);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "GIF conversion failed.");
      setStatus("");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-stone-300 bg-stone-100/70 p-6 text-center transition hover:border-stone-500 dark:border-white/[0.14] dark:bg-[#18181b] dark:hover:border-white/[0.3]"
      >
        <Upload className="mx-auto mb-2 h-5 w-5 text-stone-500 dark:text-zinc-400" />
        <p className="text-sm font-medium text-stone-800 dark:text-zinc-200">
          {file ? file.name : "Select a video clip to convert to GIF"}
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
          Uses palette-optimized @ffmpeg/ffmpeg locally (single-thread fallback on static hosts).
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => selectFile(e.target.files?.[0])}
        />
      </div>

      <div className="grid grid-cols-2 gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 sm:grid-cols-4 dark:border-white/[0.08] dark:bg-[#18181b]">
        <label className="space-y-1 text-xs text-stone-600 dark:text-zinc-400">
          Start (sec)
          <input
            type="number"
            min={0}
            value={startSec}
            onChange={(e) => setStartSec(Math.max(0, Number(e.target.value) || 0))}
            className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 font-mono text-xs text-stone-900 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
          />
        </label>
        <label className="space-y-1 text-xs text-stone-600 dark:text-zinc-400">
          Duration (sec)
          <input
            type="number"
            min={1}
            max={30}
            value={durationSec}
            onChange={(e) => setDurationSec(Math.max(1, Math.min(30, Number(e.target.value) || 5)))}
            className="w-full rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 font-mono text-xs text-stone-900 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
          />
        </label>
        <label className="space-y-1 text-xs text-stone-600 dark:text-zinc-400">
          FPS ({fps})
          <input
            type="range"
            min={6}
            max={20}
            value={fps}
            onChange={(e) => setFps(Number(e.target.value))}
            className="mt-2 w-full accent-stone-900 dark:accent-zinc-100"
          />
        </label>
        <label className="space-y-1 text-xs text-stone-600 dark:text-zinc-400">
          Width ({width}px)
          <input
            type="range"
            min={240}
            max={720}
            step={40}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
            className="mt-2 w-full accent-stone-900 dark:accent-zinc-100"
          />
        </label>

        <div className="col-span-2 flex justify-end sm:col-span-4">
          <button
            type="button"
            disabled={!file || busy}
            onClick={() => void convert()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-stone-50 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950"
          >
            {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            Create GIF
          </button>
        </div>
      </div>

      {(busy || pct > 0) && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
            <span>{status}</span>
            <span className="font-mono">{pct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-stone-900 transition-all dark:bg-zinc-100"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      {error && (
        <p className="rounded-xl border border-stone-300 bg-stone-100 px-3.5 py-2 text-xs text-stone-800 dark:border-white/[0.14] dark:bg-[#18181b] dark:text-zinc-200">
          {error}
        </p>
      )}

      {output && (
        <div className="space-y-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-stone-600 dark:text-zinc-400">
              Output: {fmtKb(output.size)}
            </span>
            <a
              href={output.url}
              download={output.name}
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-1.5 text-xs font-medium text-stone-50 no-underline dark:bg-zinc-100 dark:text-zinc-950"
            >
              <Download className="h-3.5 w-3.5" /> Download {output.name}
            </a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={output.url}
            alt="Converted GIF preview"
            className="mx-auto max-h-96 rounded-xl border border-stone-200 dark:border-white/[0.08]"
          />
        </div>
      )}
    </div>
  );
}
