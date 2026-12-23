"use client";
import { useEffect, useRef, useState } from "react";
import { Mic, Square, Download } from "lucide-react";

export default function VoiceRecorder() {
  const [recording, setRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    };
  }, []);

  const start = async () => {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      chunksRef.current = [];
      const mr = new MediaRecorder(stream);
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mr.mimeType || "audio/webm" });
        if (audioUrl) URL.revokeObjectURL(audioUrl);
        setAudioUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
        if (timerRef.current) window.clearInterval(timerRef.current);
        setRecording(false);
      };
      mr.start();
      recorderRef.current = mr;
      setElapsed(0);
      setRecording(true);
      timerRef.current = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    } catch (e) {
      setError(`Microphone access denied or unavailable: ${(e as Error).message}`);
    }
  };

  const stop = () => {
    if (recorderRef.current && recorderRef.current.state !== "inactive") {
      recorderRef.current.stop();
    }
  };

  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8">
        <div className={`flex h-20 w-20 items-center justify-center rounded-full border-2 ${recording ? "animate-pulse border-red-500 bg-red-500/10" : "border-emerald-500/50 bg-emerald-500/10"}`}>
          <Mic className={`h-8 w-8 ${recording ? "text-red-600 dark:text-red-400" : "text-emerald-600 dark:text-emerald-400"}`} />
        </div>
        <p className="font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{mm}:{ss}</p>
        {!recording ? (
          <button onClick={start} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-5 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Mic className="h-4 w-4" /> Start Recording
          </button>
        ) : (
          <button onClick={stop} className="inline-flex items-center gap-2 rounded-lg bg-red-500 px-5 py-2.5 text-xs font-semibold text-white hover:bg-red-400">
            <Square className="h-4 w-4" /> Stop Recording
          </button>
        )}
      </div>

      {error && <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">{error}</div>}

      {audioUrl && (
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
          <audio src={audioUrl} controls className="flex-1" />
          <a href={audioUrl} download="toolr-voice-note.webm" className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Download className="h-3.5 w-3.5" /> Download Audio
          </a>
        </div>
      )}
    </div>
  );
}
