"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface AppRow {
  id: number;
  company: string;
  role: string;
  version: string;
  status: "Applied" | "Interview" | "Offer" | "Rejected";
  date: string;
}

const KEY = "toolr:resume-apps";
const INIT: AppRow[] = [
  { id: 1, company: "Acme Cloud", role: "Frontend Engineer", version: "Resume_SWE_v3.pdf", status: "Interview", date: "2026-12-18" },
];

export default function ResumeVersionTracker() {
  const [rows, setRows] = useState<AppRow[]>(() => {
    if (typeof window === "undefined") return INIT;
    try {
      const s = localStorage.getItem(KEY);
      return s ? (JSON.parse(s) as AppRow[]) : INIT;
    } catch { return INIT; }
  });
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [version, setVersion] = useState("Resume_v1.pdf");

  const save = (next: AppRow[]) => {
    setRows(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const add = () => {
    if (!company.trim()) return;
    const today = new Date().toISOString().slice(0, 10);
    save([{ id: Date.now(), company: company.trim(), role: role.trim() || "Role", version, status: "Applied", date: today }, ...rows]);
    setCompany("");
    setRole("");
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-4">
        <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role Title" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={version} onChange={(e) => setVersion(e.target.value)} placeholder="Resume Version" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <button onClick={add} className="inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Plus className="h-3.5 w-3.5" /> Track App</button>
      </div>
      <div className="space-y-2">
        {rows.map((r) => (
          <div key={r.id} className="grid items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 text-xs sm:grid-cols-[1fr_1fr_130px_110px_32px]">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">{r.company} <span className="font-normal text-zinc-600 dark:text-zinc-400">— {r.role}</span></span>
            <span className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300 truncate">{r.version}</span>
            <span className="text-zinc-500">{r.date}</span>
            <select
              value={r.status}
              onChange={(e) => save(rows.map((x) => (x.id === r.id ? { ...x, status: e.target.value as AppRow["status"] } : x)))}
              className="rounded border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2 py-1 text-[11px] text-zinc-900 dark:text-zinc-100"
            >
              <option value="Applied">Applied</option>
              <option value="Interview">Interview</option>
              <option value="Offer">Offer</option>
              <option value="Rejected">Rejected</option>
            </select>
            <button onClick={() => save(rows.filter((x) => x.id !== r.id))} className="text-zinc-500 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
