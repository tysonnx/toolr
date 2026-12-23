"use client";
import { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download } from "lucide-react";

export default function CsvToPdfTable() {
  const [csv, setCsv] = useState("Name,Department,Status\nAlex,Engineering,Active\nSam,Design,Active\nMaya,Operations,Pending");

  const exportPdf = async () => {
    const rows = csv.split("\n").map((r) => r.split(",").map((c) => c.trim())).filter((r) => r.some(Boolean));
    if (rows.length === 0) return;
    const cols = Math.max(...rows.map((r) => r.length));
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    let page = doc.addPage([595, 842]);
    let y = 784;
    const margin = 40;
    const colW = (595 - margin * 2) / cols;

    rows.forEach((row, rIdx) => {
      if (y < 52) { page = doc.addPage([595, 842]); y = 784; }
      const f = rIdx === 0 ? bold : font;
      row.forEach((cell, cIdx) => {
        page.drawText(cell.slice(0, 26), { x: margin + cIdx * colW + 4, y, size: 9.5, font: f, color: rgb(0.1, 0.1, 0.12) });
      });
      y -= 6;
      page.drawLine({ start: { x: margin, y }, end: { x: 595 - margin, y }, thickness: 0.5, color: rgb(0.82, 0.82, 0.85) });
      y -= 14;
    });

    const out = await doc.save();
    const url = URL.createObjectURL(new Blob([out as BlobPart], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "table.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end"><button onClick={exportPdf} className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Export Table PDF</button></div>
      <textarea value={csv} onChange={(e) => setCsv(e.target.value)} className="h-72 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
    </div>
  );
}
