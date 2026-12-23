"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Habit { id: number; name: string; days: boolean[]; }
const KEY = "toolr:habits";
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const INIT: Habit[] = [
  { id: 1, name: "Deep Work (2h)", days: [true, true, false, false, false, false, false] },
  { id: 2, name: "Exercise (30m)", days: [true, false, true, false, false, false, false] },
];

export default function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>(() => {
    if (typeof window === "undefined") return INIT;
    try {
      const s = localStorage.getItem(KEY);
      return s ? (JSON.parse(s) as Habit[]) : INIT;
    } catch { return INIT; }
  });
  const [name, setName] = useState("");

  const save = (next: Habit[]) => {
    setHabits(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const add = () => {
    if (!name.trim()) return;
    save([...habits, { id: Date.now(), name: name.trim(), days: Array(7).fill(false) }]);
    setName("");
  };

  const toggle = (id: number, dayIdx: number) => {
    save(habits.map((h) => (h.id === id ? { ...h, days: h.days.map((v, i) => (i === dayIdx ? !v : v)) } : h)));
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder="New habit (e.g. Read 20 pages)" className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2 text-sm text-zinc-900 dark:text-zinc-100" />
        <button onClick={add} className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950"><Plus className="h-4 w-4" /> Add</button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-zinc-500">
              <th className="pb-3 text-left font-medium">Habit</th>
              {DAYS.map((d, i) => <th key={i} className="pb-3 text-center font-medium">{d}</th>)}
              <th className="pb-3 text-right font-medium">Done</th>
              <th className="pb-3 w-8" />
            </tr>
          </thead>
          <tbody>
            {habits.map((h) => {
              const done = h.days.filter(Boolean).length;
              return (
                <tr key={h.id} className="border-t border-zinc-200 dark:border-zinc-800/80">
                  <td className="py-3 pr-3 font-medium text-zinc-800 dark:text-zinc-200">{h.name}</td>
                  {h.days.map((checked, di) => (
                    <td key={di} className="py-3 text-center">
                      <button
                        onClick={() => toggle(h.id, di)}
                        className={`h-7 w-7 rounded-lg border transition ${checked ? "border-emerald-400 bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950 font-bold" : "border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-600"}`}
                      >
                        {checked ? "✓" : ""}
                      </button>
                    </td>
                  ))}
                  <td className="py-3 text-right font-mono text-emerald-700 dark:text-emerald-300">{done}/7</td>
                  <td className="py-3 text-right">
                    <button onClick={() => save(habits.filter((x) => x.id !== h.id))} className="text-zinc-500 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
