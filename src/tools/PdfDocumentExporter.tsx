"use client";
import { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download } from "lucide-react";

export default function PdfDocumentExporter() {
  const [docType, setDocType] = useState<"INVOICE" | "RECEIPT" | "QUOTE">("INVOICE");
  const [fromName, setFromName] = useState("Toolr Studio");
  const [toName, setToName] = useState("Acme Corp");
  const [refNo, setRefNo] = useState("INV-2026-001");
  const [currency, setCurrency] = useState("$");
  const [taxPct, setTaxPct] = useState(10);
  const [lines, setLines] = useState("Design Sprint, 1, 1200\nFrontend Build, 10, 85");

  const exportPdf = async () => {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    const page = doc.addPage([595, 842]);
    let y = 780;

    page.drawText(docType, { x: 50, y, size: 24, font: bold, color: rgb(0.06, 0.72, 0.51) });
    page.drawText(`#${refNo}`, { x: 430, y: y + 4, size: 12, font: bold, color: rgb(0.2, 0.2, 0.25) });
    y -= 36;
    page.drawText(`From: ${fromName}`, { x: 50, y, size: 11, font });
    page.drawText(`To: ${toName}`, { x: 320, y, size: 11, font });
    y -= 28;
    page.drawLine({ start: { x: 50, y }, end: { x: 545, y }, thickness: 1, color: rgb(0.85, 0.85, 0.87) });
    y -= 22;
    page.drawText("Item", { x: 50, y, size: 10, font: bold });
    page.drawText("Qty", { x: 340, y, size: 10, font: bold });
    page.drawText("Rate", { x: 400, y, size: 10, font: bold });
    page.drawText("Amount", { x: 480, y, size: 10, font: bold });
    y -= 18;

    let subtotal = 0;
    for (const row of lines.split("\n")) {
      const [desc, qtyStr, rateStr] = row.split(",").map((s) => s.trim());
      if (!desc) continue;
      const qty = Number(qtyStr) || 1;
      const rate = Number(rateStr) || 0;
      const amt = qty * rate;
      subtotal += amt;
      page.drawText(desc, { x: 50, y, size: 10, font });
      page.drawText(String(qty), { x: 340, y, size: 10, font });
      page.drawText(`${currency}${rate.toFixed(2)}`, { x: 400, y, size: 10, font });
      page.drawText(`${currency}${amt.toFixed(2)}`, { x: 480, y, size: 10, font });
      y -= 18;
    }

    const tax = subtotal * (taxPct / 100);
    const total = subtotal + tax;
    y -= 12;
    page.drawLine({ start: { x: 340, y }, end: { x: 545, y }, thickness: 1, color: rgb(0.85, 0.85, 0.87) });
    y -= 20;
    page.drawText(`Subtotal: ${currency}${subtotal.toFixed(2)}`, { x: 380, y, size: 10, font });
    y -= 16;
    page.drawText(`Tax (${taxPct}%): ${currency}${tax.toFixed(2)}`, { x: 380, y, size: 10, font });
    y -= 20;
    page.drawText(`Total: ${currency}${total.toFixed(2)}`, { x: 380, y, size: 13, font: bold });

    const out = await doc.save();
    const blob = new Blob([out as BlobPart], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${docType.toLowerCase()}-${refNo}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Document Type
          <select value={docType} onChange={(e) => setDocType(e.target.value as typeof docType)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100">
            <option value="INVOICE">Invoice</option>
            <option value="RECEIPT">Receipt</option>
            <option value="QUOTE">Quote</option>
          </select>
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Reference #
          <input value={refNo} onChange={(e) => setRefNo(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Currency & Tax %
          <div className="flex gap-2">
            <input value={currency} onChange={(e) => setCurrency(e.target.value)} className="w-16 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
            <input type="number" value={taxPct} onChange={(e) => setTaxPct(Number(e.target.value))} className="flex-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
          </div>
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          From
          <input value={fromName} onChange={(e) => setFromName(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">
          Bill To
          <input value={toName} onChange={(e) => setToName(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        </label>
      </div>
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
        Line Items (Description, Qty, Rate — one per line)
        <textarea value={lines} onChange={(e) => setLines(e.target.value)} className="h-32 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-xs text-zinc-900 dark:text-zinc-100" />
      </label>
      <div className="flex justify-end">
        <button onClick={exportPdf} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Download className="h-3.5 w-3.5" /> Export {docType} PDF
        </button>
      </div>
    </div>
  );
}
