"use client";
import { useState } from "react";
import { Plus, Trash2, Copy, Check } from "lucide-react";

interface Story {
  id: number;
  title: string;
  situation: string;
  task: string;
  action: string;
  result: string;
}

const KEY = "toolr:star-stories";
const INIT: Story[] = [
  {
    id: 1,
    title: "Production Outage Recovery",
    situation: "Checkout API began timing out during a peak traffic launch.",
    task: "Restore service within 15 minutes and prevent recurrence.",
    action: "Rolled back faulty query, added Redis caching, and shipped load-test CI checks.",
    result: "Recovered uptime in 8 minutes and cut peak p95 latency by 62%.",
  },
];

export default function StarInterviewBuilder() {
  const [stories, setStories] = useState<Story[]>(() => {
    if (typeof window === "undefined") return INIT;
    try {
      const s = localStorage.getItem(KEY);
      return s ? (JSON.parse(s) as Story[]) : INIT;
    } catch { return INIT; }
  });
  const [activeId, setActiveId] = useState<number>(stories[0]?.id ?? 0);
  const [copied, setCopied] = useState(false);

  const save = (next: Story[]) => {
    setStories(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const active = stories.find((s) => s.id === activeId) || stories[0];

  const add = () => {
    const item: Story = { id: Date.now(), title: "New Interview Story", situation: "", task: "", action: "", result: "" };
    save([item, ...stories]);
    setActiveId(item.id);
  };

  const update = (field: keyof Omit<Story, "id">, val: string) => {
    if (!active) return;
    save(stories.map((s) => (s.id === active.id ? { ...s, [field]: val } : s)));
  };

  const copyStory = async () => {
    if (!active) return;
    const text = `${active.title}\n\nSituation: ${active.situation}\nTask: ${active.task}\nAction: ${active.action}\nResult: ${active.result}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[240px_1fr]">
      <div className="space-y-2">
        <button onClick={add} className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-3 py-2 text-xs font-semibold text-white dark:text-zinc-950"><Plus className="h-3.5 w-3.5" /> New STAR Story</button>
        {stories.map((s) => (
          <button key={s.id} onClick={() => setActiveId(s.id)} className={`w-full rounded-xl border p-3 text-left text-xs ${active?.id === s.id ? "border-emerald-500 bg-emerald-500/10 text-zinc-900 dark:text-zinc-100" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300"}`}>
            {s.title || "Untitled Story"}
          </button>
        ))}
      </div>
      {active && (
        <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
          <div className="flex flex-wrap items-center gap-2">
            <input value={active.title} onChange={(e) => update("title", e.target.value)} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100" />
            <button onClick={copyStory} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
            <button onClick={() => save(stories.filter((s) => s.id !== active.id))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2 text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
          </div>
          {(
            [
              ["situation", "S — Situation (Context & challenge)"],
              ["task", "T — Task (What you owned)"],
              ["action", "A — Action (Specific steps you took)"],
              ["result", "R — Result (Quantified outcome)"],
            ] as const
          ).map(([field, label]) => (
            <label key={field} className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
              {label}
              <textarea value={active[field]} onChange={(e) => update(field, e.target.value)} className="h-20 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs text-zinc-900 dark:text-zinc-100" />
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
