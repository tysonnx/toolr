"use client";
import { useRef, useState } from "react";
import { Upload, Download } from "lucide-react";

function encodeWav(buffer: AudioBuffer, startSec: number, endSec: number): Blob {
  const sr = buffer.sampleRate;
  const ch = buffer.numberOfChannels;
  const start = Math.max(0, Math.floor(startSec * sr));
  const end = Math.min(buffer.length, Math.floor(endSec * sr));
  const len = Math.max(1, end - start);
  const dataSize = len * ch * 2;
  const out = new ArrayBuffer(44 + dataSize);
  const view = new DataView(out);
  const writeStr = (off: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(off + i, s.charCodeAt(i));
  };
  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, ch, true);
  view.setUint32(24, sr, true);
  view.setUint32(28, sr * ch * 2, true);
  view.setUint16(32, ch * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  let offset = 44;
  for (let i = 0; i < len; i++) {
    for (let c = 0; c < ch; c++) {
      const sample = Math.max(-1, Math.min(1, buffer.getChannelData(c)[start + i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([out], { type: "audio/wav" });
}

export default function AudioTrimTool() {
  const [audioBuf, setAudioBuf] = useState<AudioBuffer | null>(null);
  const [fileName, setFileName] = useState("");
  const [startSec, setStartSec] = useState(0);
  const [endSec, setEndSec] = useState(5);
  const [outUrl, setOutUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    const ctx = new AudioContext();
    const buf = await ctx.decodeAudioData(await f.arrayBuffer());
    setAudioBuf(buf);
    setFileName(f.name);
    setStartSec(0);
    setEndSec(Number(buf.duration.toFixed(2)));
    setOutUrl(null);
    await ctx.close();
  };

  const trim = () => {
    if (!audioBuf) return;
    if (outUrl) URL.revokeObjectURL(outUrl);
    const wav = encodeWav(audioBuf, startSec, endSec);
    setOutUrl(URL.createObjectURL(wav));
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName ? `${fileName} (${audioBuf?.duration.toFixed(2)}s)` : "Upload MP3, WAV, or OGG to trim locally"}</p>
        <input ref={inputRef} type="file" accept="audio/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      {audioBuf && (
        <div className="flex flex-wrap items-end gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Start (sec)<input type="number" step={0.1} min={0} max={audioBuf.duration} value={startSec} onChange={(e) => setStartSec(Number(e.target.value))} className="block w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">End (sec)<input type="number" step={0.1} min={0} max={audioBuf.duration} value={endSec} onChange={(e) => setEndSec(Number(e.target.value))} className="block w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
          <button onClick={trim} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">Trim to WAV</button>
        </div>
      )}
      {outUrl && (
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
          <audio src={outUrl} controls className="flex-1" />
          <a href={outUrl} download={`trimmed-${fileName.replace(/\.[^.]+$/, "")}.wav`} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950">
            <Download className="h-3.5 w-3.5" /> Download WAV
          </a>
        </div>
      )}
    </div>
  );
}
