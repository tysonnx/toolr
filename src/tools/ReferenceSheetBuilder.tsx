"use client";
import { useState } from "react";
import { Plus, Trash2, Printer } from "lucide-react";
import { escapeHtml, printSafeHtml } from "@/lib/safeHtml";

interface RefItem {
  id: number;
  name: string;
  title: string;
  company: string;
  relation: string;
  contact: string;
}

export default function ReferenceSheetBuilder() {
  const [candidate, setCandidate] = useState("Alex Rivera");
  const [refs, setRefs] = useState<RefItem[]>([
    { id: 1, name: "Sam Patel", title: "Engineering Manager", company: "Acme Cloud", relation: "Direct Manager (2023–2026)", contact: "sam@acme.example • +1 555-0192" },
    { id: 2, name: "Maya Chen", title: "Staff Product Designer", company: "Northwind Apps", relation: "Cross-functional Peer", contact: "maya@northwind.example" },
  ]);

  const printSheet = () => {
    const cards = refs
      .map(
        (r) => `<div style="border-bottom:1px solid #e4e4e7;padding:12px 0"><h3 style="margin:0">${escapeHtml(r.name)}</h3><p style="margin:2px 0;color:#059669;font-size:13px">${escapeHtml(r.title)}, ${escapeHtml(r.company)}</p><p style="margin:2px 0;font-size:12px;color:#555">${escapeHtml(r.relation)}</p><p style="margin:2px 0;font-size:12px">${escapeHtml(r.contact)}</p></div>`
      )
      .join("");
    printSafeHtml(
      `${candidate} - References`,
      `<div style="font-family:sans-serif;padding:48px;max-width:720px;margin:auto;color:#111"><h1 style="margin:0">${escapeHtml(candidate)}</h1><p style="color:#666;margin-top:4px">Professional References</p><hr/>${cards}</div>`
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <input value={candidate} onChange={(e) => setCandidate(e.target.value)} placeholder="Your Name" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <button onClick={() => setRefs((l) => [...l, { id: Date.now(), name: "", title: "", company: "", relation: "", contact: "" }])} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-800 dark:text-zinc-200"><Plus className="h-3.5 w-3.5" /> Add Reference</button>
        <button onClick={printSheet} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950"><Printer className="h-3.5 w-3.5" /> Print / Export PDF</button>
      </div>
      <div className="space-y-3">
        {refs.map((r) => (
          <div key={r.id} className="grid gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2 lg:grid-cols-3">
            <input value={r.name} onChange={(e) => setRefs((l) => l.map((x) => (x.id === r.id ? { ...x, name: e.target.value } : x)))} placeholder="Reference Name" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <input value={r.title} onChange={(e) => setRefs((l) => l.map((x) => (x.id === r.id ? { ...x, title: e.target.value } : x)))} placeholder="Title" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <input value={r.company} onChange={(e) => setRefs((l) => l.map((x) => (x.id === r.id ? { ...x, company: e.target.value } : x)))} placeholder="Company" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <input value={r.relation} onChange={(e) => setRefs((l) => l.map((x) => (x.id === r.id ? { ...x, relation: e.target.value } : x)))} placeholder="Relationship" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <input value={r.contact} onChange={(e) => setRefs((l) => l.map((x) => (x.id === r.id ? { ...x, contact: e.target.value } : x)))} placeholder="Email / Phone" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <div className="flex justify-end">
              <button onClick={() => setRefs((l) => l.filter((x) => x.id !== r.id))} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-600 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /> Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
