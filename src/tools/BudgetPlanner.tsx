"use client";
import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

interface Entry {
  id: number;
  label: string;
  amount: number;
  type: "income" | "expense";
}

const KEY = "toolr:budget-entries";
const DEFAULTS: Entry[] = [
  { id: 1, label: "Salary", amount: 4500, type: "income" },
  { id: 2, label: "Rent", amount: 1400, type: "expense" },
  { id: 3, label: "Groceries", amount: 450, type: "expense" },
];

export default function BudgetPlanner() {
  const [entries, setEntries] = useState<Entry[]>(() => {
    if (typeof window === "undefined") return DEFAULTS;
    try {
      const saved = localStorage.getItem(KEY);
      return saved ? (JSON.parse(saved) as Entry[]) : DEFAULTS;
    } catch {
      return DEFAULTS;
    }
  });
  const [label, setLabel] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<"income" | "expense">("expense");

  const save = (next: Entry[]) => {
    setEntries(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };

  const add = () => {
    const val = Number(amount);
    if (!label.trim() || !val) return;
    save([...entries, { id: Date.now(), label: label.trim(), amount: val, type }]);
    setLabel("");
    setAmount("");
  };

  const income = entries.filter((e) => e.type === "income").reduce((s, e) => s + e.amount, 0);
  const expense = entries.filter((e) => e.type === "expense").reduce((s, e) => s + e.amount, 0);
  const balance = income - expense;

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Income</p><p className="mt-1 font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">+${income.toLocaleString()}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4"><p className="text-[11px] text-zinc-500">Expenses</p><p className="mt-1 font-mono text-xl font-bold text-red-600 dark:text-red-400">-${expense.toLocaleString()}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4"><p className="text-[11px] text-emerald-700 dark:text-emerald-300">Monthly Surplus</p><p className={`mt-1 font-mono text-2xl font-bold ${balance >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>${balance.toLocaleString()}</p></div>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Label (e.g. Internet)" className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount" className="w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
        <select value={type} onChange={(e) => setType(e.target.value as "income" | "expense")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100">
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>
        <button onClick={add} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"><Plus className="h-3.5 w-3.5" /> Add</button>
      </div>

      <div className="space-y-2">
        {entries.map((e) => (
          <div key={e.id} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 text-xs">
            <span className="text-zinc-800 dark:text-zinc-200">{e.label}</span>
            <div className="flex items-center gap-3">
              <span className={`font-mono font-semibold ${e.type === "income" ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
                {e.type === "income" ? "+" : "-"}${e.amount.toLocaleString()}
              </span>
              <button onClick={() => save(entries.filter((x) => x.id !== e.id))} className="text-zinc-500 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
