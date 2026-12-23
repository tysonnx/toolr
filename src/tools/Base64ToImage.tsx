"use client";
import { useState } from "react";
import { Download, Eye } from "lucide-react";

const SAMPLE =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMjAiIGhlaWdodD0iMTIwIj48cmVjdCB3aWR0aD0iMTIwIiBoZWlnaHQ9IjEyMCIgcng9IjI0IiBmaWxsPSIjMTAxODE3Ii8+PGNpcmNsZSBjeD0iNjAiIGN5PSI2MCIgcj0iMjgiIGZpbGw9IiMxMGI5ODEiLz48L3N2Zz4=";

export default function Base64ToImage() {
  const [input, setInput] = useState(SAMPLE);
  const [error, setError] = useState<string | null>(null);

  const normalized = input.trim().startsWith("data:")
    ? input.trim()
    : input.trim()
    ? `data:image/png;base64,${input.trim()}`
    : "";

  const download = () => {
    if (!normalized) return;
    const match = normalized.match(/^data:image\/([a-zA-Z0-9+]+);/);
    const ext = match ? match[1].replace("svg+xml", "svg").replace("jpeg", "jpg") : "png";
    const a = document.createElement("a");
    a.href = normalized;
    a.download = `decoded-image.${ext}`;
    a.click();
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-xs font-medium text-zinc-700 dark:text-zinc-300">Base64 String or Data URL</label>
        <textarea
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError(null);
          }}
          placeholder="Paste data:image/... or raw base64 string"
          spellCheck={false}
          className="h-40 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300 outline-none focus:border-emerald-500/60"
        />
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {normalized && (
        <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <Eye className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Live Preview
            </span>
            <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Download Image
            </button>
          </div>
          <div className="flex justify-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-6">
            <img
              src={normalized}
              alt="Decoded preview"
              onError={() => setError("Could not decode image from this Base64 input.")}
              className="max-h-72 object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
