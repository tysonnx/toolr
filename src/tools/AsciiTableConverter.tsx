"use client";
import { useState } from "react";

export default function AsciiTableConverter() {
  const [text, setText] = useState("Toolr");
  const rows = Array.from({ length: 95 }, (_, i) => i + 32);

  return (
    <div className="space-y-4">
      <div className="space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type text to see ASCII codes..." className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-sm text-zinc-900 dark:text-zinc-100" />
        <p className="font-mono text-xs text-emerald-700 dark:text-emerald-300 break-all">
          DEC: {Array.from(text).map((c) => c.charCodeAt(0)).join(" ")}
        </p>
        <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400 break-all">
          HEX: {Array.from(text).map((c) => c.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0")).join(" ")}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6 lg:grid-cols-8">
        {rows.map((code) => (
          <div key={code} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2 text-center font-mono text-[11px]">
            <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{code === 32 ? "SPC" : String.fromCharCode(code)}</p>
            <p className="text-zinc-500">{code} / 0x{code.toString(16).toUpperCase()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
