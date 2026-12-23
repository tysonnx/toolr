"use client";
import { useRef, useState } from "react";
import { Upload } from "lucide-react";

export default function AudioWaveformViewer() {
  const [stats, setStats] = useState<{ name: string; duration: number; sampleRate: number; channels: number; peak: number } | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    const ctx = new AudioContext();
    const buf = await ctx.decodeAudioData(await f.arrayBuffer());
    const data = buf.getChannelData(0);
    let peak = 0;
    for (let i = 0; i < data.length; i++) {
      const a = Math.abs(data[i]);
      if (a > peak) peak = a;
    }
    setStats({ name: f.name, duration: buf.duration, sampleRate: buf.sampleRate, channels: buf.numberOfChannels, peak });

    const canvas = canvasRef.current;
    if (canvas) {
      const w = canvas.width;
      const h = canvas.height;
      const c = canvas.getContext("2d");
      if (c) {
        c.fillStyle = "#09090b";
        c.fillRect(0, 0, w, h);
        c.fillStyle = "#10b981";
        const step = Math.ceil(data.length / w);
        for (let i = 0; i < w; i++) {
          let min = 1, max = -1;
          for (let j = 0; j < step; j++) {
            const v = data[i * step + j] || 0;
            if (v < min) min = v;
            if (v > max) max = v;
          }
          const y1 = (1 - max) * (h / 2);
          const y2 = (1 - min) * (h / 2);
          c.fillRect(i, y1, 1, Math.max(1, y2 - y1));
        }
      }
    }
    await ctx.close();
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{stats ? stats.name : "Upload MP3, WAV, or OGG to render its waveform"}</p>
        <input ref={inputRef} type="file" accept="audio/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      <canvas ref={canvasRef} width={900} height={220} className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />

      {stats && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3 text-xs"><span className="text-zinc-500">Duration</span><p className="font-mono text-emerald-700 dark:text-emerald-300">{stats.duration.toFixed(2)} s</p></div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3 text-xs"><span className="text-zinc-500">Sample Rate</span><p className="font-mono text-emerald-700 dark:text-emerald-300">{stats.sampleRate} Hz</p></div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3 text-xs"><span className="text-zinc-500">Channels</span><p className="font-mono text-emerald-700 dark:text-emerald-300">{stats.channels}</p></div>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3 text-xs"><span className="text-zinc-500">Peak Amplitude</span><p className="font-mono text-emerald-700 dark:text-emerald-300">{(stats.peak * 100).toFixed(1)}%</p></div>
        </div>
      )}
    </div>
  );
}
