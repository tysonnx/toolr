"use client";
import { useState } from "react";

const MIMES: [string, string][] = [
  [".html", "text/html"], [".css", "text/css"], [".js", "application/javascript"], [".json", "application/json"],
  [".xml", "application/xml"], [".csv", "text/csv"], [".txt", "text/plain"], [".pdf", "application/pdf"],
  [".zip", "application/zip"], [".gz", "application/gzip"], [".png", "image/png"], [".jpg", "image/jpeg"],
  [".webp", "image/webp"], [".svg", "image/svg+xml"], [".ico", "image/x-icon"], [".gif", "image/gif"],
  [".mp3", "audio/mpeg"], [".wav", "audio/wav"], [".ogg", "audio/ogg"], [".mp4", "video/mp4"],
  [".webm", "video/webm"], [".woff2", "font/woff2"], [".wasm", "application/wasm"], [".md", "text/markdown"],
];

export default function MimeTypeLookup() {
  const [q, setQ] = useState("");
  const filtered = MIMES.filter(([ext, mime]) => `${ext} ${mime}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="space-y-4">
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by extension or MIME type (e.g. .webp, wasm, pdf)..." className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100" />
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(([ext, mime]) => (
          <div key={ext} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-4 py-3 text-xs">
            <span className="font-mono font-bold text-zinc-900 dark:text-zinc-100">{ext}</span>
            <span className="font-mono text-emerald-700 dark:text-emerald-300">{mime}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
