"use client";
import { useState } from "react";

export default function Utf8ByteInspector() {
  const [text, setText] = useState("Toolr 🚀 café");
  const enc = new TextEncoder();
  const chars = Array.from(text);
  const totalBytes = enc.encode(text).length;

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-24 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100" />
      <p className="text-xs text-zinc-600 dark:text-zinc-400">Code points: {chars.length} • UTF-8 bytes: <span className="font-mono text-emerald-600 dark:text-emerald-400">{totalBytes}</span></p>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {chars.map((ch, i) => {
          const bytes = Array.from(enc.encode(ch)).map((b) => b.toString(16).toUpperCase().padStart(2, "0"));
          const cp = ch.codePointAt(0)?.toString(16).toUpperCase().padStart(4, "0");
          return (
            <div key={i} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3">
              <div className="flex items-center justify-between">
                <span className="text-lg">{ch === " " ? "␣" : ch}</span>
                <span className="font-mono text-[10px] text-zinc-500">U+{cp}</span>
              </div>
              <p className="mt-1 font-mono text-xs text-emerald-700 dark:text-emerald-300">{bytes.join(" ")} ({bytes.length}B)</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
