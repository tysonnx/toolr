"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Square } from "lucide-react";

export default function ToneGenerator() {
  const [freq, setFreq] = useState(440);
  const [wave, setWave] = useState<OscillatorType>("sine");
  const [volume, setVolume] = useState(0.25);
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const stop = () => {
    oscRef.current?.stop();
    oscRef.current?.disconnect();
    oscRef.current = null;
    setPlaying(false);
  };

  const start = () => {
    const ctx = ctxRef.current || new AudioContext();
    ctxRef.current = ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.value = freq;
    gain.gain.value = volume;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    oscRef.current = osc;
    gainRef.current = gain;
    setPlaying(true);
  };

  useEffect(() => {
    if (oscRef.current) {
      oscRef.current.frequency.value = freq;
      oscRef.current.type = wave;
    }
    if (gainRef.current) gainRef.current.gain.value = volume;
  }, [freq, wave, volume]);

  useEffect(() => () => { oscRef.current?.stop(); }, []);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="text-center">
        <p className="font-mono text-4xl font-bold text-emerald-600 dark:text-emerald-400">{freq} Hz</p>
      </div>
      <input type="range" min={20} max={2000} value={freq} onChange={(e) => setFreq(Number(e.target.value))} className="w-full accent-emerald-500" />
      <div className="flex flex-wrap justify-center gap-2">
        {[174, 261.6, 432, 440, 528, 1000].map((f) => (
          <button key={f} onClick={() => setFreq(f)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1 font-mono text-xs text-zinc-700 dark:text-zinc-300 hover:border-emerald-500/50">
            {f} Hz
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Waveform
          <select value={wave} onChange={(e) => setWave(e.target.value as OscillatorType)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100">
            <option value="sine">Sine</option>
            <option value="square">Square</option>
            <option value="sawtooth">Sawtooth</option>
            <option value="triangle">Triangle</option>
          </select>
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Volume ({Math.round(volume * 100)}%)
          <input type="range" min={0} max={0.8} step={0.01} value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>
      <div className="flex justify-center">
        {!playing ? (
          <button onClick={start} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Play className="h-4 w-4" /> Play Tone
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
