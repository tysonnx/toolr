"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Guest {
  id: number;
  name: string;
  subtotal: number;
}

export default function SplitBillTaxTip() {
  const [taxPct, setTaxPct] = useState(8);
  const [tipPct, setTipPct] = useState(15);
  const [guests, setGuests] = useState<Guest[]>([
    { id: 1, name: "Alex", subtotal: 24 },
    { id: 2, name: "Maya", subtotal: 31.5 },
    { id: 3, name: "Jordan", subtotal: 19 },
  ]);

  const multiplier = 1 + taxPct / 100 + tipPct / 100;
  const rawTotal = guests.reduce((s, g) => s + Math.max(0, g.subtotal), 0);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="flex flex-wrap items-end gap-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Tax %<input type="number" value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className="block w-24 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Tip %<input type="number" value={tipPct} onChange={(e) => setTipPct(Number(e.target.value))} className="block w-24 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <button onClick={() => setGuests((g) => [...g, { id: Date.now(), name: `Guest ${g.length + 1}`, subtotal: 20 }])} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Plus className="h-3.5 w-3.5" /> Add Person
        </button>
      </div>
      <div className="space-y-2">
        {guests.map((g) => (
          <div key={g.id} className="grid items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 sm:grid-cols-[1fr_120px_120px_36px]">
            <input value={g.name} onChange={(e) => setGuests((list) => list.map((x) => (x.id === g.id ? { ...x, name: e.target.value } : x)))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <input type="number" step={0.5} value={g.subtotal} onChange={(e) => setGuests((list) => list.map((x) => (x.id === g.id ? { ...x, subtotal: Number(e.target.value) } : x)))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <span className="text-right font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">${(g.subtotal * multiplier).toFixed(2)}</span>
            <button onClick={() => setGuests((list) => list.filter((x) => x.id !== g.id))} className="rounded p-1.5 text-zinc-500 hover:bg-red-500/20 hover:text-red-700 dark:hover:text-red-300"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>
      <p className="text-right font-mono text-xs text-zinc-600 dark:text-zinc-400">
        Subtotal: ${rawTotal.toFixed(2)} • Grand Total: <span className="text-emerald-700 dark:text-emerald-300 font-semibold">${(rawTotal * multiplier).toFixed(2)}</span>
      </p>
    </div>
  );
}
