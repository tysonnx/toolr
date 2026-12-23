"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Loader2, Upload } from "lucide-react";
import { loadFfmpeg } from "@/lib/ffmpegClient";
import { consumePendingFile } from "@/lib/pipeline";

function fmtMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getVideoDuration(file: File): Promise<number> {
  return new Promise((resolve) => {
    const video = document.createElement("video");
    video.preload = "metadata";
    const url = URL.createObjectURL(file);
    video.onloadedmetadata = () => {
      URL.revokeObjectURL(url);
      resolve(Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0);
    };
    video.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(0);
    };
    video.src = url;
  });
}

export default function VideoCompressor() {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<"crf" | "fit25">("fit25");
  const [crf, setCrf] = useState(28);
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

  const compress = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    setPct(0);
    setStatus("Preparing video...");

    try {
      const duration = await getVideoDuration(file);
      const { ffmpeg, fetchFile } = await loadFfmpeg((msg) => setStatus(msg));

      const onProgress = ({ progress }: { progress: number }) => {
        setPct(Math.max(0, Math.min(100, Math.round(progress * 100))));
      };
      ffmpeg.on("progress", onProgress);

      const ext = file.name.split(".").pop()?.toLowerCase() || "mp4";
      const inName = `input.${ext}`;
      const base = file.name.replace(/\.[^.]+$/, "") || "video";
      const outFile = "output.mp4";
      const downloadName = mode === "fit25" ? `${base}-25mb.mp4` : `${base}-compressed.mp4`;

      try {
        await ffmpeg.writeFile(inName, await fetchFile(file));
        setStatus(
          mode === "fit25"
            ? "Encoding to fit under 25 MB (single-thread WASM)..."
            : `Encoding with CRF ${crf} (single-thread WASM)...`
        );

        const args = ["-i", inName, "-c:v", "libx264", "-preset", "ultrafast", "-movflags", "+faststart"];

        if (mode === "fit25") {
          const targetBytes = 24 * 1024 * 1024;
          const dur = duration > 0 ? duration : 30;
          const audioKbps = 96;
          const totalKbps = Math.floor((targetBytes * 8) / dur / 1000);
          const videoKbps = Math.max(150, totalKbps - audioKbps);
          args.push(
            "-b:v",
            `${videoKbps}k`,
            "-maxrate",
            `${Math.round(videoKbps * 1.2)}k`,
            "-bufsize",
            `${videoKbps * 2}k`,
            "-c:a",
            "aac",
            "-b:a",
            `${audioKbps}k`
          );
        } else {
          args.push("-crf", String(crf), "-c:a", "aac", "-b:a", "128k");
        }

        args.push(outFile);
        await ffmpeg.exec(args);

        const raw = await ffmpeg.readFile(outFile);
        const bytes = raw instanceof Uint8Array ? new Uint8Array(raw) : new TextEncoder().encode(String(raw));
        const blob = new Blob([bytes.buffer], { type: "video/mp4" });

        setOutput((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return {
            url: URL.createObjectURL(blob),
            size: blob.size,
            name: downloadName,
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
      setError(err instanceof Error ? err.message : "Video compression failed.");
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
          {file ? `${file.name} (${fmtMb(file.size)})` : "Select a video (MP4, MOV, WebM)"}
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
          Runs single-thread @ffmpeg/ffmpeg WASM locally (no SharedArrayBuffer required). First run downloads the WASM core.
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="video/*"
          className="hidden"
          onChange={(e) => selectFile(e.target.files?.[0])}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setMode("fit25")}
            className={`rounded-lg border px-3 py-1.5 font-medium transition ${
              mode === "fit25"
                ? "border-stone-900 bg-stone-900 text-stone-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                : "border-stone-200 bg-white text-stone-600 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
            }`}
          >
            Fit Under 25 MB
          </button>
          <button
            type="button"
            onClick={() => setMode("crf")}
            className={`rounded-lg border px-3 py-1.5 font-medium transition ${
              mode === "crf"
                ? "border-stone-900 bg-stone-900 text-stone-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                : "border-stone-200 bg-white text-stone-600 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
            }`}
          >
            Quality (CRF)
          </button>

          {mode === "crf" && (
            <label className="ml-2 inline-flex items-center gap-2 text-stone-600 dark:text-zinc-400">
              CRF {crf}
              <input
                type="range"
                min={20}
                max={38}
                value={crf}
                onChange={(e) => setCrf(Number(e.target.value))}
                className="w-24 accent-stone-900 dark:accent-zinc-100"
              />
            </label>
          )}
        </div>

        <button
          type="button"
          disabled={!file || busy}
          onClick={() => void compress()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-stone-50 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950"
        >
          {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Compress Video
        </button>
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

      {output && file && (
        <div className="space-y-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap gap-4 font-mono text-stone-600 dark:text-zinc-400">
              <span>Original: {fmtMb(file.size)}</span>
              <span>Compressed: {fmtMb(output.size)}</span>
              <span>
                Saved: {Math.max(0, Math.round((1 - output.size / file.size) * 100))}%
              </span>
            </div>
            <a
              href={output.url}
              download={output.name}
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-1.5 text-xs font-medium text-stone-50 no-underline dark:bg-zinc-100 dark:text-zinc-950"
            >
              <Download className="h-3.5 w-3.5" /> Download {output.name}
            </a>
          </div>
          <video
            src={output.url}
            controls
            className="mx-auto max-h-96 w-full rounded-xl border border-stone-200 bg-black dark:border-white/[0.08]"
          />
        </div>
      )}
    </div>
  );
}
