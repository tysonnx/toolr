"use client";
import { useMemo, useState } from "react";

export default function RegexTester() {
  const [pattern, setPattern] = useState("\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,}\\b");
  const [flags, setFlags] = useState("gi");
  const [text, setText] = useState(
    "Contact support@toolr.pages.dev or hello@example.com for more info."
  );

  const toggleFlag = (flag: string) => {
    setFlags((prev) =>
      prev.includes(flag) ? prev.replace(flag, "") : prev + flag
    );
  };

  const result = useMemo(() => {
    if (!pattern) return { matches: [] as string[], error: null as string | null };
    try {
      const safeFlags = flags.includes("g") ? flags : flags + "g";
      const re = new RegExp(pattern, safeFlags);
      const matches = Array.from(text.matchAll(re), (m) => m[0]);
      return { matches, error: null };
    } catch (e) {
      return { matches: [], error: (e as Error).message };
    }
  }, [pattern, flags, text]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-1 items-center rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-900 dark:text-zinc-100 focus-within:border-emerald-500/60">
          <span className="text-zinc-600 mr-1">/</span>
          <input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="Regular expression..."
            className="w-full bg-transparent outline-none"
            spellCheck={false}
          />
          <span className="text-zinc-600 ml-1">/{flags}</span>
        </div>

        <div className="flex gap-1.5">
          {["g", "i", "m"].map((f) => (
            <button
              key={f}
              onClick={() => toggleFlag(f)}
              className={`rounded-lg px-2.5 py-2 font-mono text-xs font-medium transition ${
                flags.includes(f)
                  ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950"
                  : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
              }`}
              title={`Toggle flag ${f}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {result.error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
          Invalid Regex: {result.error}
        </div>
      )}

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste test string here..."
        spellCheck={false}
        className="h-44 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
      />

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
          <span>Matches</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-medium">
            {result.matches.length} found
          </span>
        </div>
        {result.matches.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {result.matches.map((m, i) => (
              <span
                key={i}
                className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-300"
              >
                {m}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-zinc-600">No matches for the current pattern.</p>
        )}
      </div>
    </div>
  );
}