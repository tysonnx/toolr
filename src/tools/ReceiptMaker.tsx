"use client";
import { useState } from "react";
import { Printer } from "lucide-react";
import { escapeHtml, printSafeHtml } from "@/lib/safeHtml";

export default function ReceiptMaker() {
  const [store, setStore] = useState("Toolr Coffee Roasters");
  const [date, setDate] = useState("2026-12-23");
  const [receiptNo, setReceiptNo] = useState("RCP-402");
  const [method, setMethod] = useState("Card ending 4242");
  const [itemsText, setItemsText] = useState("Espresso Tonic, 5.50\nAlmond Croissant, 4.25\nCold Brew Bottle, 6.00");

  const parsed = itemsText
    .split("\n")
    .map((line) => line.split(","))
    .filter((p) => p[0]?.trim())
    .map((p) => ({ name: p[0].trim(), price: Number(p[1]) || 0 }));
  const total = parsed.reduce((s, i) => s + i.price, 0);

  const printReceipt = () => {
    const lines = parsed.map((i) => `<div style="display:flex;justify-content:space-between;padding:4px 0"><span>${escapeHtml(i.name)}</span><span>$${i.price.toFixed(2)}</span></div>`).join("");
    printSafeHtml(
      `Receipt ${receiptNo}`,
      `<div style="font-family:monospace;padding:24px;max-width:320px;margin:auto">
      <h2 style="text-align:center;margin:0">${escapeHtml(store)}</h2><p style="text-align:center;font-size:12px">#${escapeHtml(receiptNo)} • ${escapeHtml(date)}</p><hr/>
      ${lines}<hr/><div style="display:flex;justify-content:space-between;font-weight:bold;font-size:16px"><span>TOTAL</span><span>$${total.toFixed(2)}</span></div>
      <p style="font-size:12px;margin-top:16px">Paid via: ${escapeHtml(method)}</p><p style="text-align:center;font-size:11px;margin-top:24px">Thank you!</p>
    </div>`
    );
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
        <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Business Name<input value={store} onChange={(e) => setStore(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Date<input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
          <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Receipt #<input value={receiptNo} onChange={(e) => setReceiptNo(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        </div>
        <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Payment Method<input value={method} onChange={(e) => setMethod(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Items (Name, Price)<textarea value={itemsText} onChange={(e) => setItemsText(e.target.value)} className="h-32 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2 font-mono text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <button onClick={printReceipt} className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Printer className="h-3.5 w-3.5" /> Print / Export Receipt PDF
        </button>
      </div>
      <div className="mx-auto w-full max-w-xs rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white p-6 font-mono text-xs text-zinc-900 shadow-lg">
        <p className="text-center text-sm font-bold">{store}</p>
        <p className="text-center text-[10px] text-zinc-500">#{receiptNo} • {date}</p>
        <hr className="my-3 border-dashed border-zinc-300" />
        <div className="space-y-1.5">
          {parsed.map((i, idx) => (
            <div key={idx} className="flex justify-between"><span>{i.name}</span><span>${i.price.toFixed(2)}</span></div>
          ))}
        </div>
        <hr className="my-3 border-dashed border-zinc-300" />
        <div className="flex justify-between text-sm font-bold"><span>TOTAL</span><span>${total.toFixed(2)}</span></div>
        <p className="mt-3 text-[10px] text-zinc-500">Paid via: {method}</p>
      </div>
    </div>
  );
}
