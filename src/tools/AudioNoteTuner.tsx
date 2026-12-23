"use client";
import { useState } from "react";

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

export default function AudioNoteTuner() {
  const [freq, setFreq] = useState(440);
  const midi = Math.round(69 + 12 * Math.log2(Math.max(1, freq) / 440));
  const noteName = NOTES[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  const exactFreq = 440 * Math.pow(2, (midi - 69) / 12);
  const cents = Math.round(1200 * Math.log2(Math.max(1, freq) / exactFreq));

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <label className="block space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
        Frequency (Hz)
        <input type="number" min={20} max={20000} value={freq} onChange={(e) => setFreq(Number(e.target.value))} className="w-full max-w-xs rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm dark:border-zinc-800 dark:bg-zinc-950" />
      </label>
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Nearest Note</p><p className="mt-1 font-mono text-2xl font-semibold">{noteName}{octave}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">MIDI Number</p><p className="mt-1 font-mono text-2xl font-semibold">{midi}</p></div>
        <div className="rounded-xl border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Deviation</p><p className="mt-1 font-mono text-2xl font-semibold">{cents >= 0 ? `+${cents}` : cents}¢</p></div>
      </div>
    </div>
  );
}
