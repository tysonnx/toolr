"use client";
import { useState } from "react";

interface Offer {
  name: string;
  base: number;
  bonusPct: number;
  equityYr: number;
  signOn: number;
  commuteCostYr: number;
}

export default function SalaryOfferComparator() {
  const [a, setA] = useState<Offer>({ name: "Offer A (Startup)", base: 145000, bonusPct: 10, equityYr: 30000, signOn: 10000, commuteCostYr: 0 });
  const [b, setB] = useState<Offer>({ name: "Offer B (Enterprise)", base: 165000, bonusPct: 15, equityYr: 15000, signOn: 0, commuteCostYr: 4800 });

  const calc = (o: Offer) => {
    const bonus = o.base * (o.bonusPct / 100);
    const yr1 = o.base + bonus + o.equityYr + o.signOn - o.commuteCostYr;
    const recurring = o.base + bonus + o.equityYr - o.commuteCostYr;
    return { bonus, yr1, recurring };
  };

  const ca = calc(a);
  const cb = calc(b);
  const winner = ca.recurring === cb.recurring ? "Tie" : ca.recurring > cb.recurring ? a.name : b.name;

  const renderCard = (o: Offer, set: (v: Offer) => void, c: ReturnType<typeof calc>) => (
    <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
      <input value={o.name} onChange={(e) => set({ ...o, name: e.target.value })} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100" />
      <div className="grid grid-cols-2 gap-2.5 text-xs text-zinc-600 dark:text-zinc-400">
        <label className="space-y-1">Base Salary<input type="number" value={o.base} onChange={(e) => set({ ...o, base: Number(e.target.value) })} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1">Bonus (%)<input type="number" value={o.bonusPct} onChange={(e) => set({ ...o, bonusPct: Number(e.target.value) })} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1">Equity / Yr<input type="number" value={o.equityYr} onChange={(e) => set({ ...o, equityYr: Number(e.target.value) })} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1">Sign-On (Yr 1)<input type="number" value={o.signOn} onChange={(e) => set({ ...o, signOn: Number(e.target.value) })} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-zinc-900 dark:text-zinc-100" /></label>
        <label className="col-span-2 space-y-1">Annual Commute / Cost Deduction<input type="number" value={o.commuteCostYr} onChange={(e) => set({ ...o, commuteCostYr: Number(e.target.value) })} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="grid grid-cols-2 gap-2 pt-2">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3"><p className="text-[10px] text-zinc-500">Year 1 Total</p><p className="font-mono text-lg font-bold text-zinc-900 dark:text-zinc-100">${c.yr1.toLocaleString()}</p></div>
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3"><p className="text-[10px] text-emerald-700 dark:text-emerald-300">Recurring / Yr</p><p className="font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">${c.recurring.toLocaleString()}</p></div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        {renderCard(a, setA, ca)}
        {renderCard(b, setB, cb)}
      </div>
      <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-center text-sm text-zinc-900 dark:text-zinc-100">
        Higher net recurring comp: <strong className="text-emerald-600 dark:text-emerald-400">{winner}</strong>{" "}
        <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">(${Math.abs(ca.recurring - cb.recurring).toLocaleString()}/yr difference)</span>
      </div>
    </div>
  );
}
