"use client";
import { useMemo, useState } from "react";
import { Download } from "lucide-react";

const SAMPLE = `1
00:00:01,000 --> 00:00:04,500
Welcome to Toolr subtitles.

2
00:00:05,000 --> 00:00:08,250
Shift timestamps forward or back.`;

function parseMs(ts: string): number {
  const m = ts.trim().match(/(\d{2}):(\d{2}):(\d{2})[,.](\d{3})/);
  if (!m) return 0;
  return Number(m[1]) * 3600000 + Number(m[2]) * 60000 + Number(m[3]) * 1000 + Number(m[4]);
}

function fmtMs(ms: number, sep: "," | "."): string {
  const clamped = Math.max(0, Math.round(ms));
  const h = Math.floor(clamped / 3600000);
  const m = Math.floor((clamped % 3600000) / 60000);
  const s = Math.floor((clamped % 60000) / 1000);
  const r = clamped % 1000;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}${sep}${String(r).padStart(3, "0")}`;
}

export default function SubtitleShifter() {
  const [input, setInput] = useState(SAMPLE);
  const [shiftMs, setShiftMs] = useState(1500);
  const [format, setFormat] = useState<"srt" | "vtt">("srt");

  const output = useMemo(() => {
    const sep = format === "vtt" ? "." : ",";
    const shifted = input.replace(
      /(\d{2}:\d{2}:\d{2}[,.]\d{3})\s*-->\s*(\d{2}:\d{2}:\d{2}[,.]\d{3})/g,
      (_, a, b) => `${fmtMs(parseMs(a) + shiftMs, sep)} --> ${fmtMs(parseMs(b) + shiftMs, sep)}`
    );
    if (format === "vtt") {
      return shifted.startsWith("WEBVTT") ? shifted : `WEBVTT\n\n${shifted}`;
    }
    return shifted.replace(/^WEBVTT\s*/i, "");
  }, [input, shiftMs, format]);

  const download = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `shifted.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
          Shift (ms)
          <input type="number" step={100} value={shiftMs} onChange={(e) => setShiftMs(Number(e.target.value))} className="w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        </label>
        <select value={format} onChange={(e) => setFormat(e.target.value as "srt" | "vtt")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
          <option value="srt">Export .SRT</option>
          <option value="vtt">Export .VTT</option>
        </select>
        <button onClick={download} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Download className="h-3.5 w-3.5" /> Download .{format}
        </button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="h-72 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={output} className="h-72 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
