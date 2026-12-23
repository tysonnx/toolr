"use client";
import { useState } from "react";
import { Printer, Copy, Check } from "lucide-react";
import { escapeHtml, printSafeHtml } from "@/lib/safeHtml";

export default function ResignationLetterGen() {
  const [name, setName] = useState("Alex Rivera");
  const [manager, setManager] = useState("Manager Name");
  const [company, setCompany] = useState("Current Company");
  const [role, setRole] = useState("Software Engineer");
  const [lastDay, setLastDay] = useState("2027-01-08");
  const [tone, setTone] = useState<"standard" | "short" | "warm">("standard");
  const [copied, setCopied] = useState(false);

  const letter =
    tone === "short"
      ? `Dear ${manager},\n\nPlease accept this letter as formal notice of my resignation from my position as ${role} at ${company}. My last working day will be ${lastDay}.\n\nI will ensure a smooth handover of all ongoing responsibilities before my departure.\n\nSincerely,\n${name}`
      : tone === "warm"
      ? `Dear ${manager},\n\nI am writing to share the bittersweet news that I am resigning from my role as ${role} at ${company}, effective ${lastDay}.\n\nThank you so much for your mentorship, trust, and support during my time here. I am truly grateful for everything our team built together and will do all I can to make the transition seamless.\n\nLet's stay in touch!\n\nWarm regards,\n${name}`
      : `Dear ${manager},\n\nPlease accept this letter as formal notification that I am resigning from my position as ${role} with ${company}. My final day will be ${lastDay}, providing two weeks' notice.\n\nThank you for the opportunities for growth and collaboration during my tenure. During the transition period, I am committed to documenting my work and handing over all active projects smoothly.\n\nSincerely,\n${name}`;

  const printDoc = () => {
    printSafeHtml(
      "Resignation Letter",
      `<div style="font-family:Georgia,serif;padding:56px;max-width:680px;margin:auto;color:#111;line-height:1.65;white-space:pre-line">${escapeHtml(letter)}</div>`
    );
  };

  const copy = async () => {
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["standard", "warm", "short"] as const).map((t) => (
          <button key={t} onClick={() => setTone(t)} className={`rounded-lg px-3 py-1.5 text-xs capitalize ${tone === t ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
            {t} tone
          </button>
        ))}
      </div>
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2 lg:grid-cols-5">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={manager} onChange={(e) => setManager(e.target.value)} placeholder="Manager" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Your Role" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input type="date" value={lastDay} onChange={(e) => setLastDay(e.target.value)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
      </div>
      <div className="flex justify-end gap-2">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
        <button onClick={printDoc} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Printer className="h-3.5 w-3.5" /> Print / Save PDF</button>
      </div>
      <textarea readOnly value={letter} className="h-64 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100" />
    </div>
  );
}
