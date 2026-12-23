"use client";
import { useRef, useState } from "react";
import { Upload, Camera, Download } from "lucide-react";

export default function VideoFrameCapture() {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [captured, setCaptured] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined) => {
    if (!f) return;
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    setVideoUrl(URL.createObjectURL(f));
    setFileName(f.name);
    setCaptured(null);
  };

  const capture = () => {
    const v = videoRef.current;
    if (!v) return;
    const canvas = document.createElement("canvas");
    canvas.width = v.videoWidth;
    canvas.height = v.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(v, 0, 0, canvas.width, canvas.height);
    setCaptured(canvas.toDataURL("image/png"));
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName || "Upload a video file (MP4, WebM, MOV) to grab a frame"}</p>
        <input ref={inputRef} type="file" accept="video/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {videoUrl && (
        <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
          <video ref={videoRef} src={videoUrl} controls className="max-h-96 w-full rounded-xl" />
          <div className="flex justify-end">
            <button onClick={capture} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Camera className="h-3.5 w-3.5" /> Capture Current Frame
            </button>
          </div>
        </div>
      )}

      {captured && (
        <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <img src={captured} alt="Captured frame" className="max-h-80 w-auto mx-auto rounded-lg" />
          <div className="flex justify-end">
            <a href={captured} download="video-frame.png" className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download Frame PNG
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
