"use client";
import { useState } from "react";

export default function DebtPayoffCalc() {
  const [balance, setBalance] = useState(8000);
  const [apr, setApr] = useState(19.9);
  const [payment, setPayment] = useState(300);

  let bal = balance;
  let months = 0;
  let interest = 0;
  const r = apr / 100 / 12;
  const tooLow = payment <= balance * r;
  if (!tooLow) {
    while (bal > 0 && months < 600) {
      const i = bal * r;
      interest += i;
      bal = bal + i - payment;
      months++;
    }
  }

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Balance<input type="number" value={balance} onChange={(e) => setBalance(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">APR (%)<input type="number" step={0.1} value={apr} onChange={(e) => setApr(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Monthly Payment<input type="number" value={payment} onChange={(e) => setPayment(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" /></label>
      </div>
      {tooLow ? (
        <p className="text-xs text-red-600 dark:text-red-400">Monthly payment must exceed first month&apos;s interest ({(balance * r).toFixed(2)}).</p>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Payoff Time</p><p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{months} months ({(months / 12).toFixed(1)} yrs)</p></div>
          <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"><p className="text-xs text-zinc-500">Total Interest Paid</p><p className="mt-1 font-mono text-2xl font-semibold text-red-600 dark:text-red-400">{interest.toLocaleString(undefined, { maximumFractionDigits: 2 })}</p></div>
        </div>
      )}
    </div>
  );
}
