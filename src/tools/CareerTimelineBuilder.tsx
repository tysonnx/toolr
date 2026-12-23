"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Role { id: number; period: string; title: string; company: string; note: string; }
const KEY = "toolr:career-timeline";
const INIT: Role[] = [
  { id: 1, period: "2023 – Present", title: "Senior Software Engineer", company: "Acme Cloud", note: "Checkout & API reliability" },
  { id: 2, period: "2020 – 2023", title: "Software Engineer", company: "Northwind Apps", note: "Design system & web platform" },
];

export default function CareerTimelineBuilder() {
  const [roles, setRoles] = useState<Role[]>(() => {
    if (typeof window === "undefined") return INIT;
    try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : INIT; } catch { return INIT; }
  });
  const [period, setPeriod] = useState("");
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");

  const save = (next: Role[]) => { setRoles(next); localStorage.setItem(KEY, JSON.stringify(next)); };

  return (
    <div className="space-y-4">
      <div className="grid gap-2 sm:grid-cols-4">
        <input value={period} onChange={(e) => setPeriod(e.target.value)} placeholder="2024 – 2026" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Role Title" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <button onClick={() => { if (!title.trim()) return; save([{ id: Date.now(), period: period || "Present", title: title.trim(), company: company.trim(), note: "" }, ...roles]); setPeriod(""); setTitle(""); setCompany(""); }} className="inline-flex items-center justify-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Plus className="h-3.5 w-3.5" /> Add</button>
      </div>
      <div className="space-y-3 border-l border-zinc-200 pl-4 dark:border-zinc-800">
        {roles.map((r) => (
          <div key={r.id} className="flex items-start justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
            <div>
              <p className="font-mono text-[11px] text-zinc-500">{r.period}</p>
              <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">{r.title}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{r.company}{r.note ? ` · ${r.note}` : ""}</p>
            </div>
            <button onClick={() => save(roles.filter((x) => x.id !== r.id))} className="text-zinc-400 hover:text-red-500"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
