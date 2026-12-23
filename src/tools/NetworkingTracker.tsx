"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Contact { id: number; name: string; company: string; nextStep: string; done: boolean; }
const KEY = "toolr:networking";

export default function NetworkingTracker() {
  const [list, setList] = useState<Contact[]>(() => {
    if (typeof window === "undefined") return [];
    try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : []; } catch { return []; }
  });
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [nextStep, setNextStep] = useState("");

  const save = (next: Contact[]) => { setList(next); localStorage.setItem(KEY, JSON.stringify(next)); };

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-4">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Contact name" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={nextStep} onChange={(e) => setNextStep(e.target.value)} placeholder="Follow-up note" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <button onClick={() => { if (!name.trim()) return; save([{ id: Date.now(), name: name.trim(), company, nextStep, done: false }, ...list]); setName(""); setCompany(""); setNextStep(""); }} className="inline-flex items-center justify-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Plus className="h-3.5 w-3.5" /> Save</button>
      </div>
      <div className="space-y-2">
        {list.length === 0 && <p className="rounded-xl border border-dashed border-zinc-300 p-6 text-center text-xs text-zinc-500 dark:border-zinc-800">No contacts logged yet.</p>}
        {list.map((c) => (
          <div key={c.id} className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs dark:border-zinc-800 dark:bg-zinc-950">
            <input type="checkbox" checked={c.done} onChange={() => save(list.map((x) => (x.id === c.id ? { ...x, done: !x.done } : x)))} className="h-4 w-4 accent-zinc-900 dark:accent-zinc-100" />
            <div className="flex-1">
              <p className={c.done ? "line-through text-zinc-400" : "font-medium text-zinc-900 dark:text-zinc-100"}>{c.name} {c.company && <span className="font-normal text-zinc-500">· {c.company}</span>}</p>
              {c.nextStep && <p className="text-zinc-500">{c.nextStep}</p>}
            </div>
            <button onClick={() => save(list.filter((x) => x.id !== c.id))} className="text-zinc-400 hover:text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
