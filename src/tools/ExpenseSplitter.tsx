"use client";
import { useMemo, useState } from "react";
import { Plus, Trash2, ArrowRight } from "lucide-react";

interface Member {
  id: string;
  name: string;
  paid: number;
}

interface Transfer {
  from: string;
  to: string;
  amount: number;
}

function computeSettlements(members: Member[]): Transfer[] {
  if (members.length < 2) return [];
  const total = members.reduce((sum, m) => sum + m.paid, 0);
  const share = total / members.length;

  const debtors = members
    .map((m) => ({ name: m.name || "Person", bal: share - m.paid }))
    .filter((m) => m.bal > 0.01)
    .sort((a, b) => b.bal - a.bal);

  const creditors = members
    .map((m) => ({ name: m.name || "Person", bal: m.paid - share }))
    .filter((m) => m.bal > 0.01)
    .sort((a, b) => b.bal - a.bal);

  const transfers: Transfer[] = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const pay = Math.min(debtors[i].bal, creditors[j].bal);
    transfers.push({
      from: debtors[i].name,
      to: creditors[j].name,
      amount: pay,
    });
    debtors[i].bal -= pay;
    creditors[j].bal -= pay;
    if (debtors[i].bal < 0.01) i++;
    if (creditors[j].bal < 0.01) j++;
  }

  return transfers;
}

export default function ExpenseSplitter() {
  const [members, setMembers] = useState<Member[]>([
    { id: "1", name: "Alice", paid: 1200 },
    { id: "2", name: "Bob", paid: 300 },
    { id: "3", name: "Sam", paid: 0 },
  ]);

  const total = useMemo(() => members.reduce((s, m) => s + m.paid, 0), [members]);
  const perPerson = members.length > 0 ? total / members.length : 0;
  const settlements = useMemo(() => computeSettlements(members), [members]);

  const update = (id: string, patch: Partial<Member>) => {
    setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-3">
        {members.map((m) => (
          <div
            key={m.id}
            className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3"
          >
            <input
              value={m.name}
              onChange={(e) => update(m.id, { name: e.target.value })}
              placeholder="Name"
              className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
            />
            <input
              type="number"
              min="0"
              value={m.paid}
              onChange={(e) => update(m.id, { paid: Math.max(0, Number(e.target.value) || 0) })}
              placeholder="Paid"
              className="w-28 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
            />
            <button
              onClick={() => setMembers((prev) => prev.filter((x) => x.id !== m.id))}
              disabled={members.length <= 2}
              className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-30"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}

        <button
          onClick={() =>
            setMembers((prev) => [
              ...prev,
              { id: crypto.randomUUID(), name: `Person ${prev.length + 1}`, paid: 0 },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          <Plus className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Add Person
        </button>
      </div>

      <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4 h-fit">
        <div className="grid grid-cols-2 gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
          <div>
            <p className="text-[11px] text-zinc-500">Total</p>
            <p className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{total.toFixed(2)}</p>
          </div>
          <div>
            <p className="text-[11px] text-zinc-500">Per Person</p>
            <p className="text-lg font-bold text-emerald-600 dark:text-emerald-400">{perPerson.toFixed(2)}</p>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Settle Up</p>
          {settlements.length === 0 ? (
            <p className="text-xs text-zinc-500">All settled up.</p>
          ) : (
            settlements.map((t, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs"
              >
                <span className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200">
                  {t.from} <ArrowRight className="h-3 w-3 text-emerald-600 dark:text-emerald-400" /> {t.to}
                </span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">{t.amount.toFixed(2)}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}