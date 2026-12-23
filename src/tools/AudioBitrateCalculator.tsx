"use client";
import { useState } from "react";

export default function AudioBitrateCalculator() {
  const [minutes, setMinutes] = useState(5);
  const [bitrateKbps, setBitrateKbps] = useState(320);
  const [sampleRate, setSampleRate] = useState(44100);
  const [bitDepth, setBitDepth] = useState(16);
  const [channels, setChannels] = useState(2);

  const seconds = Math.max(0, minutes * 60);
  const compressedMb = (seconds * bitrateKbps) / 8 / 1024;
  const wavMb = (seconds * sampleRate * (bitDepth / 8) * channels) / (1024 * 1024);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Minutes<input type="number" min={0} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">MP3/AAC (kbps)<select value={bitrateKbps} onChange={(e) => setBitrateKbps(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value={64}>64</option><option value={128}>128</option><option value={192}>192</option><option value={256}>256</option><option value={320}>320</option></select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Sample Rate<select value={sampleRate} onChange={(e) => setSampleRate(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value={44100}>44.1 kHz</option><option value={48000}>48 kHz</option><option value={96000}>96 kHz</option></select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Bit Depth<select value={bitDepth} onChange={(e) => setBitDepth(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value={16}>16-bit</option><option value={24}>24-bit</option><option value={32}>32-bit</option></select></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Channels<select value={channels} onChange={(e) => setChannels(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value={1}>Mono (1)</option><option value={2}>Stereo (2)</option></select></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Compressed ({bitrateKbps} kbps)</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{compressedMb.toFixed(2)} MB</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Uncompressed WAV</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{wavMb.toFixed(2)} MB</p></div>
      </div>
    </div>
  );
}
