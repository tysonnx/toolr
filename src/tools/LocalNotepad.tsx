"use client";
import { useState } from "react";
import { Download, Trash2 } from "lucide-react";

const KEY = "toolr:local-notepad";

export default function LocalNotepad() {
  const [text, setText] = useState(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem(KEY) || "";
  });

  const update = (v: string) => {
    setText(v);
    localStorage.setItem(KEY, v);
  };

  const download = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "toolr-note.txt";
    a.click();
    URL.revokeObjectURL(url);
  };

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-600 dark:text-zinc-400">
        <span>Auto-saved in browser localStorage • {words} words • {text.length} chars</span>
        <div className="flex gap-2">
          <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Download className="h-3.5 w-3.5" /> Export .txt
          </button>
          <button onClick={() => update("")} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
            <Trash2 className="h-3.5 w-3.5" /> Clear
          </button>
        </div>
      </div>
      <textarea
        value={text}
        onChange={(e) => update(e.target.value)}
        placeholder="Notes and drafts (saved in localStorage)."
        className="h-[26rem] w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500/60"
      />
    </div>
  );
}
