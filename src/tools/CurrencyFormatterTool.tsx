"use client";
import { useState } from "react";

const CURRENCIES = ["USD", "EUR", "GBP", "INR", "JPY", "CAD", "AUD"];

export default function CurrencyFormatterTool() {
  const [amount, setAmount] = useState(1234567.89);
  const [locale, setLocale] = useState("en-US");

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Amount<input type="number" step={0.01} value={amount} onChange={(e) => setAmount(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Locale<select value={locale} onChange={(e) => setLocale(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100"><option value="en-US">en-US</option><option value="en-IN">en-IN</option><option value="en-GB">en-GB</option><option value="de-DE">de-DE</option><option value="fr-FR">fr-FR</option><option value="ja-JP">ja-JP</option></select></label>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {CURRENCIES.map((code) => (
          <div key={code} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
            <p className="text-[10px] text-zinc-500">{code}</p>
            <p className="mt-1 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-300">
              {new Intl.NumberFormat(locale, { style: "currency", currency: code }).format(amount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
