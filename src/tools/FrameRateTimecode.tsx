"use client";
import { useState } from "react";

export default function FrameRateTimecode() {
  const [frames, setFrames] = useState(1850);
  const [fps, setFps] = useState(24);

  const safeFps = Math.max(1, Math.round(fps));
  const f = Math.max(0, Math.floor(frames));
  const ff = f % safeFps;
  const totalSec = Math.floor(f / safeFps);
  const ss = totalSec % 60;
  const mm = Math.floor(totalSec / 60) % 60;
  const hh = Math.floor(totalSec / 3600);
  const tc = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}:${String(ff).padStart(2, "0")}`;

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Frame Count<input type="number" min={0} value={frames} onChange={(e) => setFrames(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Frame Rate (FPS)<select value={fps} onChange={(e) => setFps(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950"><option value={24}>24 fps</option><option value={25}>25 fps</option><option value={30}>30 fps</option><option value={60}>60 fps</option></select></label>
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-xs text-zinc-500">SMPTE Timecode (HH:MM:SS:FF)</p>
        <p className="mt-1 font-mono text-3xl font-semibold text-zinc-900 dark:text-zinc-100">{tc}</p>
      </div>
    </div>
  );
}
