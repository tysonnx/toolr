"use client";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";

interface MediaInfo {
  name: string;
  type: string;
  sizeKb: string;
  duration: string;
  resolution?: string;
  sampleRate?: string;
  channels?: string;
}

export default function MediaMetadataInspector() {
  const [info, setInfo] = useState<MediaInfo | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    const base: MediaInfo = {
      name: f.name,
      type: f.type || "unknown",
      sizeKb: `${(f.size / 1024).toFixed(1)} KB (${(f.size / 1048576).toFixed(2)} MB)`,
      duration: "Measuring...",
    };
    const url = URL.createObjectURL(f);
    if (f.type.startsWith("video/")) {
      const v = document.createElement("video");
      v.preload = "metadata";
      v.onloadedmetadata = () => {
        setInfo({
          ...base,
          duration: `${v.duration.toFixed(2)} s`,
          resolution: `${v.videoWidth} × ${v.videoHeight}`,
        });
        URL.revokeObjectURL(url);
      };
      v.src = url;
    } else if (f.type.startsWith("audio/")) {
      const a = document.createElement("audio");
      a.preload = "metadata";
      a.onloadedmetadata = async () => {
        let sampleRate = "—";
        let channels = "—";
        try {
          const ctx = new AudioContext();
          const decoded = await ctx.decodeAudioData(await f.arrayBuffer());
          sampleRate = `${decoded.sampleRate} Hz`;
          channels = String(decoded.numberOfChannels);
          await ctx.close();
        } catch {
          /* ignore decode fallback */
        }
        setInfo({ ...base, duration: `${a.duration.toFixed(2)} s`, sampleRate, channels });
        URL.revokeObjectURL(url);
      };
      a.src = url;
    } else {
      setInfo({ ...base, duration: "N/A" });
    }
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">Upload a video or audio file to inspect metadata</p>
        <input ref={inputRef} type="file" accept="video/*,audio/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {info && (
        <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5 sm:grid-cols-2">
          {Object.entries(info)
            .filter(([, v]) => v)
            .map(([k, v]) => (
              <div key={k} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
                <p className="text-[10px] uppercase tracking-wider text-zinc-500">{k}</p>
                <p className="mt-1 font-mono text-xs text-emerald-700 dark:text-emerald-300 break-all">{v}</p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
