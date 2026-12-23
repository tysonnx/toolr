"use client";
import { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download } from "lucide-react";

export default function TextToPdfTool() {
  const [text, setText] = useState("Meeting Notes\n\n- Finalize release checklist\n- Verify security headers\n- Publish static export");
  const [filename, setFilename] = useState("notes");

  const exportPdf = async () => {
    const doc = await PDFDocument.create();
    const font = await doc.embedFont(StandardFonts.Helvetica);
    let page = doc.addPage([595, 842]);
    let y = 792;
    const margin = 48;
    const maxW = 499;
    const drawLine = (s: string) => {
      if (y < 48) { page = doc.addPage([595, 842]); y = 792; }
      page.drawText(s, { x: margin, y, size: 11, font, color: rgb(0.12, 0.12, 0.14) });
      y -= 16;
    };
    for (const raw of text.split("\n")) {
      if (!raw.trim()) { y -= 8; continue; }
      let line = "";
      for (const word of raw.split(/\s+/)) {
        const test = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(test, 11) > maxW && line) { drawLine(line); line = word; }
        else line = test;
      }
      if (line) drawLine(line);
    }
    const out = await doc.save();
    const url = URL.createObjectURL(new Blob([out as BlobPart], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename || "notes"}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <input value={filename} onChange={(e) => setFilename(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <button onClick={exportPdf} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"><Download className="h-3.5 w-3.5" /> Export PDF</button>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-80 w-full rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
    </div>
  );
}
