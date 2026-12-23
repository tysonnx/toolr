"use client";
import { useMemo, useState } from "react";

export default function WordCounter() {
  const [text, setText] = useState(
    "Clear writing removes unnecessary words while keeping the main point easy to scan."
  );

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/) : [];
    const wordCount = words.length;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s+/g, "").length;
    const sentences = trimmed ? trimmed.split(/[.!?]+/).filter((s) => s.trim()).length : 0;
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim()).length : 0;
    const readingMin = Math.max(wordCount > 0 ? 1 : 0, Math.ceil(wordCount / 225));
    const speakingMin = Math.max(wordCount > 0 ? 1 : 0, Math.ceil(wordCount / 140));

    const freq = new Map<string, number>();
    words.forEach((w) => {
      const clean = w.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (clean.length < 3) return;
      freq.set(clean, (freq.get(clean) ?? 0) + 1);
    });
    const topWords = Array.from(freq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);

    return {
      wordCount,
      chars,
      charsNoSpaces,
      sentences,
      paragraphs,
      readingMin,
      speakingMin,
      topWords,
    };
  }, [text]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Words", stats.wordCount],
          ["Characters", stats.chars],
          ["No Spaces", stats.charsNoSpaces],
          ["Sentences", stats.sentences],
          ["Paragraphs", stats.paragraphs],
          ["Read Time", `${stats.readingMin} min`],
          ["Speak Time", `${stats.speakingMin} min`],
        ].map(([label, value]) => (
          <div
            key={String(label)}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-3.5 py-2.5"
          >
            <p className="text-[10px] uppercase tracking-wider text-zinc-500">{label}</p>
            <p className="mt-0.5 text-lg font-bold text-emerald-600 dark:text-emerald-400">{value}</p>
          </div>
        ))}
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste or type your text here..."
        className="h-56 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
      />

      {stats.topWords.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Top Keywords</p>
          <div className="flex flex-wrap gap-2">
            {stats.topWords.map(([word, count]) => (
              <span
                key={word}
                className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1 text-xs text-zinc-700 dark:text-zinc-300"
              >
                {word} <span className="ml-1 text-emerald-600 dark:text-emerald-400 font-mono">×{count}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}