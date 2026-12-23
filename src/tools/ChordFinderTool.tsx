"use client";
import { useState } from "react";

const NOTES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const CHORDS: Record<string, number[]> = {
  Major: [0, 4, 7],
  Minor: [0, 3, 7],
  "Maj7": [0, 4, 7, 11],
  "Min7": [0, 3, 7, 10],
  "Dom7": [0, 4, 7, 10],
  Sus2: [0, 2, 7],
  Sus4: [0, 5, 7],
  Dim: [0, 3, 6],
};

export default function ChordFinderTool() {
  const [root, setRoot] = useState("C");
  const [kind, setKind] = useState("Major");
  const rootIdx = NOTES.indexOf(root);
  const notes = CHORDS[kind].map((semi) => NOTES[(rootIdx + semi) % 12]);

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="flex flex-wrap gap-3">
        <select value={root} onChange={(e) => setRoot(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950">
          {NOTES.map((n) => <option key={n} value={n}>{n}</option>)}
        </select>
        <select value={kind} onChange={(e) => setKind(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950">
          {Object.keys(CHORDS).map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
      </div>
      <div className="flex flex-wrap gap-2">
        {notes.map((n, i) => (
          <span key={i} className="rounded-xl border border-zinc-200 bg-white px-5 py-3 font-mono text-lg font-semibold text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">{n}</span>
        ))}
      </div>
      <p className="font-mono text-xs text-zinc-500">Semitones: {CHORDS[kind].join(" – ")}</p>
    </div>
  );
}
