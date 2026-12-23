"use client";
import { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download } from "lucide-react";

const SAMPLE = `# Project Brief

Short summary document exported directly to PDF.

## Notes
- Fast local rendering
- Selectable text output
- Print-ready margins`;

export default function MarkdownToPdf() {
  const [md, setMd] = useState(SAMPLE);
  const [title, setTitle] = useState("document");
  const [busy, setBusy] = useState(false);

  const exportPdf = async () => {
    setBusy(true);
    try {
      const doc = await PDFDocument.create();
      const regular = await doc.embedFont(StandardFonts.Helvetica);
      const bold = await doc.embedFont(StandardFonts.HelveticaBold);
      let page = doc.addPage([595, 842]);
      let y = 790;
      const margin = 50;
      const maxWidth = 495;

      const ensureSpace = (needed: number) => {
        if (y - needed < 50) {
          page = doc.addPage([595, 842]);
          y = 790;
        }
      };

      const drawWrapped = (text: string, size: number, isBold: boolean, indent = 0) => {
        const font = isBold ? bold : regular;
        const words = text.split(/\s+/);
        let line = "";
        for (const word of words) {
          const test = line ? `${line} ${word}` : word;
          if (font.widthOfTextAtSize(test, size) > maxWidth - indent && line) {
            ensureSpace(size + 6);
            page.drawText(line, { x: margin + indent, y, size, font, color: rgb(0.1, 0.1, 0.12) });
            y -= size + 5;
            line = word;
          } else {
            line = test;
          }
        }
        if (line) {
          ensureSpace(size + 6);
          page.drawText(line, { x: margin + indent, y, size, font, color: rgb(0.1, 0.1, 0.12) });
          y -= size + 6;
        }
      };

      for (const rawLine of md.split("\n")) {
        const line = rawLine.trim();
        if (!line) {
          y -= 10;
        } else if (line.startsWith("# ")) {
          y -= 4;
          drawWrapped(line.slice(2), 20, true);
          y -= 4;
        } else if (line.startsWith("## ")) {
          y -= 4;
          drawWrapped(line.slice(3), 15, true);
          y -= 2;
        } else if (line.startsWith("- ") || line.startsWith("* ")) {
          drawWrapped(`• ${line.slice(2)}`, 11, false, 12);
        } else {
          drawWrapped(line.replace(/\*\*/g, "").replace(/`/g, ""), 11, false);
        }
      }

      const out = await doc.save();
      const blob = new Blob([out as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${title || "document"}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Output filename"
          className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100"
        />
        <button onClick={exportPdf} disabled={busy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Download className="h-3.5 w-3.5" /> {busy ? "Generating..." : "Export PDF"}
        </button>
      </div>
      <textarea
        value={md}
        onChange={(e) => setMd(e.target.value)}
        className="h-80 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
      />
    </div>
  );
}
