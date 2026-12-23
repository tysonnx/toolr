"use client";
import { useState } from "react";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { Download } from "lucide-react";

export default function ResumeToPdfExport() {
  const [name, setName] = useState("Alex Rivera");
  const [contact, setContact] = useState("alex@example.com | +1 555-0100 | San Francisco, CA | github.com/alex");
  const [summary, setSummary] = useState("Software engineer with 5+ years building reliable TypeScript, React, and Node.js products.");
  const [experience, setExperience] = useState("Senior Engineer | Acme Corp | 2023-Present\n- Cut page load times by 45% across 12 core routes.\n- Led migration to Postgres 16 with zero downtime.\n\nEngineer | Beta Labs | 2020-2023\n- Built automated billing workflows processing $2M/mo.");
  const [skills, setSkills] = useState("TypeScript, React, Next.js, Node.js, PostgreSQL, Docker, AWS");
  const [education, setEducation] = useState("B.S. Computer Science | UC Davis | 2020");
  const [lastKb, setLastKb] = useState<string | null>(null);

  const exportVectorPdf = async () => {
    const doc = await PDFDocument.create();
    const regular = await doc.embedFont(StandardFonts.Helvetica);
    const bold = await doc.embedFont(StandardFonts.HelveticaBold);
    let page = doc.addPage([612, 792]); // US Letter
    const margin = 46;
    const maxW = 612 - margin * 2;
    let y = 744;

    const ensure = (h: number) => {
      if (y - h < 42) {
        page = doc.addPage([612, 792]);
        y = 746;
      }
    };

    const drawWrapped = (text: string, size: number, font = regular, color = rgb(0.12, 0.12, 0.14), indent = 0) => {
      const words = text.split(/\s+/);
      let line = "";
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (font.widthOfTextAtSize(test, size) > maxW - indent && line) {
          ensure(size + 4);
          page.drawText(line, { x: margin + indent, y, size, font, color });
          y -= size + 3.5;
          line = word;
        } else {
          line = test;
        }
      }
      if (line) {
        ensure(size + 4);
        page.drawText(line, { x: margin + indent, y, size, font, color });
        y -= size + 4;
      }
    };

    const section = (title: string) => {
      y -= 8;
      ensure(22);
      page.drawText(title.toUpperCase(), { x: margin, y, size: 9.5, font: bold, color: rgb(0.02, 0.59, 0.41) });
      y -= 4;
      page.drawLine({ start: { x: margin, y }, end: { x: 612 - margin, y }, thickness: 0.8, color: rgb(0.82, 0.82, 0.85) });
      y -= 12;
    };

    page.drawText(name, { x: margin, y, size: 22, font: bold, color: rgb(0.05, 0.05, 0.07) });
    y -= 16;
    drawWrapped(contact, 9.5, regular, rgb(0.35, 0.35, 0.4));

    if (summary.trim()) {
      section("Summary");
      drawWrapped(summary.trim(), 10);
    }
    if (experience.trim()) {
      section("Experience");
      for (const raw of experience.split("\n")) {
        const line = raw.trim();
        if (!line) { y -= 5; continue; }
        if (line.startsWith("- ")) drawWrapped(`• ${line.slice(2)}`, 10, regular, rgb(0.15, 0.15, 0.18), 10);
        else drawWrapped(line, 10.5, bold, rgb(0.06, 0.06, 0.08));
      }
    }
    if (skills.trim()) {
      section("Skills");
      drawWrapped(skills.trim(), 10);
    }
    if (education.trim()) {
      section("Education");
      drawWrapped(education.trim(), 10);
    }

    const out = await doc.save({ useObjectStreams: true });
    setLastKb((out.byteLength / 1024).toFixed(1));
    const url = URL.createObjectURL(new Blob([out as BlobPart], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name.replace(/\s+/g, "_")}_Resume.pdf`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
      <p className="text-xs text-zinc-600 dark:text-zinc-400">Generates a lightweight, selectable ATS-friendly PDF with <code className="text-emerald-600 dark:text-emerald-400">pdf-lib</code>.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Full Name<input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Contact Line<input value={contact} onChange={(e) => setContact(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Summary<textarea value={summary} onChange={(e) => setSummary(e.target.value)} className="h-20 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Experience (- bullets supported)<textarea value={experience} onChange={(e) => setExperience(e.target.value)} className="h-36 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Skills<textarea value={skills} onChange={(e) => setSkills(e.target.value)} className="h-20 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Education<textarea value={education} onChange={(e) => setEducation(e.target.value)} className="h-20 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-300">{lastKb ? `Last exported PDF size: ${lastKb} KB` : "Ready to export tiny vector PDF"}</span>
        <button onClick={exportVectorPdf} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          <Download className="h-3.5 w-3.5" /> Export Ultra-Light Vector PDF
        </button>
      </div>
    </div>
  );
}
