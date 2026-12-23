"use client";
import { useEffect, useState } from "react";
import { Play, Square } from "lucide-react";

export default function TextToSpeech() {
  const [text, setText] = useState("Enter any text here to preview it with your browser speech voices.");
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceUri, setVoiceUri] = useState("");
  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      setVoices(list);
      if (list.length > 0) setVoiceUri((prev) => prev || list[0].voiceURI);
    };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const speak = () => {
    if (!("speechSynthesis" in window) || !text.trim()) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = voices.find((item) => item.voiceURI === voiceUri);
    if (v) u.voice = v;
    u.rate = rate;
    u.pitch = pitch;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  const stop = () => {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="h-44 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500/60"
      />
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Voice
          <select value={voiceUri} onChange={(e) => setVoiceUri(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
            {voices.map((v) => (
              <option key={v.voiceURI} value={v.voiceURI}>{v.name} ({v.lang})</option>
            ))}
          </select>
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Speed ({rate.toFixed(2)}x)
          <input type="range" min={0.5} max={2} step={0.05} value={rate} onChange={(e) => setRate(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Pitch ({pitch.toFixed(2)})
          <input type="range" min={0.5} max={1.8} step={0.05} value={pitch} onChange={(e) => setPitch(Number(e.target.value))} className="w-full accent-emerald-500" />
        </label>
      </div>
      <div className="flex gap-2">
        <button onClick={speak} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Play className="h-3.5 w-3.5" /> Speak
        </button>
        {speaking && (
          <button onClick={stop} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-4 py-2 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
            <Square className="h-3.5 w-3.5" /> Stop
          </button>
        )}
      </div>
    </div>
  );
}
