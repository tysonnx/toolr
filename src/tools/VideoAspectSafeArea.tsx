"use client";
import { useState } from "react";

export default function VideoAspectSafeArea() {
  const [minutes, setMinutes] = useState(10);
  const [videoMbps, setVideoMbps] = useState(12);
  const [audioKbps, setAudioKbps] = useState(192);

  const sec = Math.max(0, minutes * 60);
  const videoMb = (sec * videoMbps) / 8;
  const audioMb = (sec * audioKbps) / 8 / 1000;
  const totalMb = videoMb + audioMb;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Duration (min)<input type="number" min={0} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Video Bitrate (Mbps)<input type="number" step={0.5} value={videoMbps} onChange={(e) => setVideoMbps(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Audio Bitrate (kbps)<input type="number" value={audioKbps} onChange={(e) => setAudioKbps(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
      </div>
      <div className="flex flex-wrap gap-2">
        {[[5, "720p Web"], [12, "1080p YouTube"], [35, "4K Standard"], [60, "4K High"]].map(([mbps, label]) => (
          <button key={label as string} onClick={() => setVideoMbps(mbps as number)} className="rounded-lg border border-zinc-200 bg-white px-3 py-1 text-xs dark:border-zinc-800 dark:bg-zinc-950">{label as string} ({mbps} Mbps)</button>
        ))}
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-xs text-zinc-500">Estimated Export File Size</p>
        <p className="mt-1 font-mono text-3xl font-semibold text-zinc-900 dark:text-zinc-100">{totalMb >= 1024 ? `${(totalMb / 1024).toFixed(2)} GB` : `${totalMb.toFixed(1)} MB`}</p>
      </div>
    </div>
  );
}
