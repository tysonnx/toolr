"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Course { id: number; name: string; credits: number; grade: number; }

export default function GpaCalculator() {
  const [scale, setScale] = useState<4 | 10>(4);
  const [courses, setCourses] = useState<Course[]>([
    { id: 1, name: "Algorithms", credits: 4, grade: 3.7 },
    { id: 2, name: "Databases", credits: 3, grade: 4.0 },
    { id: 3, name: "Systems", credits: 3, grade: 3.3 },
  ]);

  const totalCredits = courses.reduce((s, c) => s + Math.max(0, c.credits), 0);
  const weighted = courses.reduce((s, c) => s + Math.max(0, c.credits) * Math.min(scale, Math.max(0, c.grade)), 0);
  const gpa = totalCredits > 0 ? weighted / totalCredits : 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {([4, 10] as const).map((s) => (
            <button key={s} onClick={() => setScale(s)} className={`rounded-lg px-3 py-1.5 text-xs ${scale === s ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>
              {s}.0 Scale
            </button>
          ))}
        </div>
        <button onClick={() => setCourses((l) => [...l, { id: Date.now(), name: "", credits: 3, grade: scale === 4 ? 3.5 : 8.5 }])} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">
          <Plus className="h-3.5 w-3.5" /> Add Course
        </button>
      </div>
      <div className="space-y-2">
        {courses.map((c) => (
          <div key={c.id} className="grid items-center gap-2 sm:grid-cols-[1fr_100px_100px_32px]">
            <input value={c.name} onChange={(e) => setCourses((l) => l.map((x) => (x.id === c.id ? { ...x, name: e.target.value } : x)))} placeholder="Course name" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
            <input type="number" min={0} step={0.5} value={c.credits} onChange={(e) => setCourses((l) => l.map((x) => (x.id === c.id ? { ...x, credits: Number(e.target.value) } : x)))} className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
            <input type="number" min={0} max={scale} step={0.1} value={c.grade} onChange={(e) => setCourses((l) => l.map((x) => (x.id === c.id ? { ...x, grade: Number(e.target.value) } : x)))} className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
            <button onClick={() => setCourses((l) => l.filter((x) => x.id !== c.id))} className="text-zinc-400 hover:text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>
      <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-5 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <p className="text-xs text-zinc-500">Weighted GPA ({totalCredits} credits)</p>
        <p className="mt-1 font-mono text-3xl font-semibold text-zinc-900 dark:text-zinc-100">{gpa.toFixed(2)} / {scale}.0</p>
      </div>
    </div>
  );
}
