"use client";
import { useState } from "react";
import { Printer, Plus, Trash2 } from "lucide-react";
import { escapeHtml, printSafeHtml } from "@/lib/safeHtml";

interface LineItem {
  id: number;
  desc: string;
  qty: number;
  rate: number;
}

export default function InvoiceGenerator() {
  const [from, setFrom] = useState("Your Studio LLC\nhello@example.com");
  const [to, setTo] = useState("Client Inc.\nbilling@client.com");
  const [invoiceNo, setInvoiceNo] = useState("INV-001");
  const [dueDate, setDueDate] = useState("2026-12-31");
  const [taxPct, setTaxPct] = useState(10);
  const [currency, setCurrency] = useState("$");
  const [items, setItems] = useState<LineItem[]>([
    { id: 1, desc: "UI/UX Design & Prototyping", qty: 1, rate: 1500 },
    { id: 2, desc: "Development Hours", qty: 12, rate: 90 },
  ]);

  const subtotal = items.reduce((s, i) => s + i.qty * i.rate, 0);
  const tax = subtotal * (taxPct / 100);
  const total = subtotal + tax;

  const printDoc = () => {
    const rows = items
      .map(
        (i) =>
          `<tr><td style="padding:8px;border-bottom:1px solid #e5e7eb">${escapeHtml(i.desc)}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right">${escapeHtml(String(i.qty))}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right">${escapeHtml(currency)}${i.rate.toFixed(2)}</td><td style="padding:8px;border-bottom:1px solid #e5e7eb;text-align:right">${escapeHtml(currency)}${(i.qty * i.rate).toFixed(2)}</td></tr>`
      )
      .join("");
    printSafeHtml(
      `Invoice ${invoiceNo}`,
      `<div style="font-family:sans-serif;padding:40px;color:#111">
      <div style="display:flex;justify-content:space-between"><div><h1 style="margin:0;color:#059669">INVOICE</h1><p style="color:#666">#${escapeHtml(invoiceNo)} • Due ${escapeHtml(dueDate)}</p></div><div style="text-align:right;white-space:pre-line">${escapeHtml(from)}</div></div>
      <div style="margin:24px 0"><strong style="font-size:12px;color:#666">BILL TO</strong><div style="white-space:pre-line;margin-top:4px">${escapeHtml(to)}</div></div>
      <table style="width:100%;border-collapse:collapse"><thead><tr style="background:#f3f4f6"><th style="padding:8px;text-align:left">Description</th><th style="padding:8px;text-align:right">Qty</th><th style="padding:8px;text-align:right">Rate</th><th style="padding:8px;text-align:right">Amount</th></tr></thead><tbody>${rows}</tbody></table>
      <div style="margin-top:20px;text-align:right"><p>Subtotal: ${escapeHtml(currency)}${subtotal.toFixed(2)}</p><p>Tax (${escapeHtml(String(taxPct))}%): ${escapeHtml(currency)}${tax.toFixed(2)}</p><h2>Total: ${escapeHtml(currency)}${total.toFixed(2)}</h2></div>
    </div>`
    );
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Invoice #<input value={invoiceNo} onChange={(e) => setInvoiceNo(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Due Date<input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Currency<input value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Tax %<input type="number" value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">From<textarea value={from} onChange={(e) => setFrom(e.target.value)} className="h-16 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">Bill To<textarea value={to} onChange={(e) => setTo(e.target.value)} className="h-16 w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="space-y-2">
        {items.map((it) => (
          <div key={it.id} className="grid items-center gap-2 sm:grid-cols-[1fr_80px_100px_100px_32px]">
            <input value={it.desc} onChange={(e) => setItems((l) => l.map((x) => (x.id === it.id ? { ...x, desc: e.target.value } : x)))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <input type="number" value={it.qty} onChange={(e) => setItems((l) => l.map((x) => (x.id === it.id ? { ...x, qty: Number(e.target.value) } : x)))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <input type="number" value={it.rate} onChange={(e) => setItems((l) => l.map((x) => (x.id === it.id ? { ...x, rate: Number(e.target.value) } : x)))} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" />
            <span className="text-right font-mono text-xs text-emerald-700 dark:text-emerald-300">{currency}{(it.qty * it.rate).toFixed(2)}</span>
            <button onClick={() => setItems((l) => l.filter((x) => x.id !== it.id))} className="text-zinc-500 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button onClick={() => setItems((l) => [...l, { id: Date.now(), desc: "New Item", qty: 1, rate: 100 }])} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
          <Plus className="h-3.5 w-3.5" /> Add Line
        </button>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400">Total: {currency}{total.toFixed(2)}</span>
          <button onClick={printDoc} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Printer className="h-3.5 w-3.5" /> Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
