"use client";
import { useMemo, useState } from "react";

function countSyllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 3) return w ? 1 : 0;
  const cleaned = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const matches = cleaned.match(/[aeiouy]{1,2}/g);
  return matches ? Math.max(1, matches.length) : 1;
}

export default function ReadingLevelEstimator() {
  const [text, setText] = useState(
    "Simple sentences are easy to read. Clear writing helps busy readers understand your message quickly without losing important details."
  );

  const stats = useMemo(() => {
    const words = text.trim().match(/[A-Za-z0-9']+/g) || [];
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim().length > 0);
    const syllables = words.reduce((s, w) => s + countSyllables(w), 0);
    const wc = Math.max(1, words.length);
    const sc = Math.max(1, sentences.length);
    const ease = 206.835 - 1.015 * (wc / sc) - 84.6 * (syllables / wc);
    const grade = 0.39 * (wc / sc) + 11.8 * (syllables / wc) - 15.59;
    const label = ease >= 80 ? "Very Easy" : ease >= 60 ? "Standard / Plain" : ease >= 50 ? "Fairly Difficult" : "Difficult / Academic";
    return { words: words.length, sentences: sentences.length, syllables, ease, grade, label };
  }, [text]);

  return (
    <div className="space-y-4">
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-44 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Flesch Reading Ease</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{stats.ease.toFixed(1)}</p><p className="text-[10px] text-zinc-600 dark:text-zinc-400">{stats.label}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Grade Level</p><p className="mt-1 font-mono text-2xl font-bold text-zinc-900 dark:text-zinc-100">{Math.max(0, stats.grade).toFixed(1)}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Words / Sentences</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{stats.words} / {stats.sentences}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Est. Syllables</p><p className="mt-1 font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100">{stats.syllables}</p></div>
      </div>
    </div>
  );
}
