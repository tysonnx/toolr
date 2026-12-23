"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";

export default function NoiseGenerator() {
  const [kind, setKind] = useState<"white" | "pink" | "brown">("brown");
  const [volume, setVolume] = useState(0.25);
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const srcRef = useRef<AudioBufferSourceNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stop = () => {
    srcRef.current?.stop();
    srcRef.current?.disconnect();
    srcRef.current = null;
    setPlaying(false);
  };

  const buildBuffer = (ctx: AudioContext, type: "white" | "pink" | "brown") => {
    const length = ctx.sampleRate * 3;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const out = buffer.getChannelData(0);
    let last = 0;
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      if (type === "white") {
        out[i] = white * 0.6;
      } else if (type === "pink") {
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        out[i] = (b0 + b1 + b2 + white * 0.18) * 1.4;
      } else {
        out[i] = (last + 0.02 * white) / 1.02;
        last = out[i];
        out[i] *= 2.8;
      }
    }
    return buffer;
  };

  const start = (type = kind) => {
    stop();
    const ctx = ctxRef.current || new AudioContext();
    ctxRef.current = ctx;
    const src = ctx.createBufferSource();
    src.buffer = buildBuffer(ctx, type);
    src.loop = true;
    const gain = ctx.createGain();
    gain.gain.value = volume;
    src.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    srcRef.current = src;
    gainRef.current = gain;
    setPlaying(true);
  };

  useEffect(() => {
    if (gainRef.current) gainRef.current.gain.value = volume;
  }, [volume]);

  useEffect(() => () => { srcRef.current?.stop(); }, []);

  return (
    <div className="space-y-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        {(
          [
            ["white", "White Noise", "Crisp masking for noisy rooms"],
            ["pink", "Pink Noise", "Balanced rain-like focus tone"],
            ["brown", "Brown Noise", "Deep rumble for deep work & sleep"],
          ] as const
        ).map(([id, title, desc]) => (
          <button
            key={id}
            onClick={() => {
              setKind(id);
              if (playing) start(id);
            }}
            className={`rounded-xl border p-4 text-left transition ${kind === id ? "border-emerald-500 bg-emerald-500/10" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-zinc-300 dark:hover:border-zinc-700"}`}
          >
            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</p>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{desc}</p>
          </button>
        ))}
      </div>
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
        Volume ({Math.round(volume * 100)}%)
        <input type="range" min={0} max={0.8} step={0.01} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full accent-emerald-500" />
      </label>
      <div className="flex justify-center">
        {!playing ? (
          <button onClick={() => start(kind)} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Play className="h-4 w-4" /> Start {kind} noise
          </button>
        ) : (
          <button onClick={stop} className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-6 py-2.5 text-xs font-semibold text-white hover:bg-red-400">
            <Square className="h-4 w-4" /> Stop
          </button>
        )}
      </div>
    </div>
  );
}
