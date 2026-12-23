"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Item { id: number; name: string; value: number; kind: "asset" | "liability"; }
const KEY = "toolr:net-worth";
const INIT: Item[] = [
  { id: 1, name: "Checking & Savings", value: 18000, kind: "asset" },
  { id: 2, name: "Investments", value: 42000, kind: "asset" },
  { id: 3, name: "Credit Card", value: 2500, kind: "liability" },
];

export default function NetWorthTracker() {
  const [items, setItems] = useState<Item[]>(() => {
    if (typeof window === "undefined") return INIT;
    try {
      const s = localStorage.getItem(KEY);
      return s ? (JSON.parse(s) as Item[]) : INIT;
    } catch { return INIT; }
  });
  const [name, setName] = useState("");
  const [val, setVal] = useState("");
  const [kind, setKind] = useState<"asset" | "liability">("asset");

  const save = (next: Item[]) => {
    setItems(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const assets = items.filter((i) => i.kind === "asset").reduce((s, i) => s + i.value, 0);
  const liabilities = items.filter((i) => i.kind === "liability").reduce((s, i) => s + i.value, 0);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Assets</p><p className="mt-1 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">${assets.toLocaleString()}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Liabilities</p><p className="mt-1 font-mono text-xl font-bold text-red-600 dark:text-red-400">${liabilities.toLocaleString()}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Net Worth</p><p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">${(assets - liabilities).toLocaleString()}</p></div>
      </div>
      <div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Account name" className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <input type="number" value={val} onChange={(e) => setVal(e.target.value)} placeholder="Value" className="w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <select value={kind} onChange={(e) => setKind(e.target.value as "asset" | "liability")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
          <option value="asset">Asset</option>
          <option value="liability">Liability</option>
        </select>
        <button onClick={() => { if (!name.trim()) return; save([...items, { id: Date.now(), name: name.trim(), value: Number(val) || 0, kind }]); setName(""); setVal(""); }} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Plus className="h-3.5 w-3.5" /> Add</button>
      </div>
      <div className="space-y-2">
        {items.map((i) => (
          <div key={i.id} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 text-xs">
            <span className="text-zinc-800 dark:text-zinc-200">{i.name}</span>
            <div className="flex items-center gap-3">
              <span className={`font-mono font-semibold ${i.kind === "asset" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>${i.value.toLocaleString()}</span>
              <button onClick={() => save(items.filter((x) => x.id !== i.id))} className="text-zinc-500 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
