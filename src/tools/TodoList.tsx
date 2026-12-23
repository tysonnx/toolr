"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Todo { id: number; text: string; done: boolean; }
const KEY = "toolr:todos";

export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const s = localStorage.getItem(KEY);
      return s ? (JSON.parse(s) as Todo[]) : [];
    } catch { return []; }
  });
  const [input, setInput] = useState("");

  const save = (next: Todo[]) => {
    setTodos(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const add = () => {
    if (!input.trim()) return;
    save([{ id: Date.now(), text: input.trim(), done: false }, ...todos]);
    setInput("");
  };

  const doneCount = todos.filter((t) => t.done).length;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="Add a task and press Enter..."
          className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500/60"
        />
        <button onClick={add} className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Plus className="h-4 w-4" /> Add
        </button>
      </div>
      <div className="flex items-center justify-between text-xs text-zinc-500">
        <span>{doneCount} / {todos.length} completed (saved locally)</span>
        {doneCount > 0 && (
          <button onClick={() => save(todos.filter((t) => !t.done))} className="text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400">Clear completed</button>
        )}
      </div>
      <div className="space-y-2">
        {todos.length === 0 && <p className="rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 p-6 text-center text-xs text-zinc-500">No tasks yet.</p>}
        {todos.map((t) => (
          <div key={t.id} className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-4 py-3">
            <input type="checkbox" checked={t.done} onChange={() => save(todos.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} className="h-4 w-4 accent-emerald-500" />
            <span className={`flex-1 text-sm ${t.done ? "line-through text-zinc-500" : "text-zinc-900 dark:text-zinc-100"}`}>{t.text}</span>
            <button onClick={() => save(todos.filter((x) => x.id !== t.id))} className="text-zinc-500 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
