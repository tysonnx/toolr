"use client";
import { useState } from "react";
import { Printer, Copy, Check } from "lucide-react";
import { escapeHtml, printSafeHtml } from "@/lib/safeHtml";

type StyleId = "modern" | "executive" | "startup" | "switch";

export default function CoverLetterBuilder() {
  const [name, setName] = useState("Alex Rivera");
  const [contact, setContact] = useState("alex@example.com • +1 555-0100");
  const [company, setCompany] = useState("Acme Corp");
  const [role, setRole] = useState("Senior Product Engineer");
  const [manager, setManager] = useState("Hiring Team");
  const [win, setWin] = useState("rebuilt our checkout stack in Next.js, lifting conversion by 6.2%");
  const [why, setWhy] = useState("your commitment to fast, local-first developer tooling");
  const [style, setStyle] = useState<StyleId>("modern");
  const [copied, setCopied] = useState(false);

  const opening =
    style === "startup"
      ? `I love building fast, reliable products — which is why the ${role} role at ${company} immediately caught my eye.`
      : style === "executive"
      ? `I am writing to express strong interest in the ${role} position at ${company}, where I can align engineering execution with measurable business outcomes.`
      : style === "switch"
      ? `While my background spans adjacent domains, I bring transferable systems thinking and hands-on delivery directly aligned with the ${role} opportunity at ${company}.`
      : `I am excited to apply for the ${role} role at ${company}.`;

  const body = `Dear ${manager},\n\n${opening}\n\nIn my most recent role, I ${win}. I thrive in high-ownership environments where clarity, speed, and craftsmanship matter.\n\nWhat excites me most about ${company} is ${why}. I would love to bring that same momentum to your team and help ship your next milestones.\n\nThank you for your time and consideration. I would welcome the chance to discuss how my experience fits your goals.\n\nBest regards,\n${name}\n${contact}`;

  const printLetter = () => {
    printSafeHtml(
      `Cover Letter - ${company}`,
      `<div style="font-family:Georgia,serif;padding:56px;max-width:720px;margin:auto;color:#111;line-height:1.65"><h2 style="margin:0">${escapeHtml(name)}</h2><p style="color:#555;font-size:13px;margin:2px 0 24px">${escapeHtml(contact)}</p><div style="white-space:pre-line;font-size:14px">${escapeHtml(body)}</div></div>`
    );
  };

  const copy = async () => {
    await navigator.clipboard.writeText(body);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(["modern", "executive", "startup", "switch"] as const).map((s) => (
          <button key={s} onClick={() => setStyle(s)} className={`rounded-lg px-3 py-1.5 text-xs capitalize ${style === s ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
            {s === "switch" ? "Career Switch" : s}
          </button>
        ))}
      </div>
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2 lg:grid-cols-3">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Your Name<input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Contact Info<input value={contact} onChange={(e) => setContact(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Hiring Manager<input value={manager} onChange={(e) => setManager(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Company<input value={company} onChange={(e) => setCompany(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-2">Target Role<input value={role} onChange={(e) => setRole(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-3">Top Accomplishment (I ...)<input value={win} onChange={(e) => setWin(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400 sm:col-span-3">Why This Company<input value={why} onChange={(e) => setWhy(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100" /></label>
      </div>
      <div className="flex justify-end gap-2">
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
        <button onClick={printLetter} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white dark:text-zinc-950"><Printer className="h-3.5 w-3.5" /> Print / Save PDF</button>
      </div>
      <textarea readOnly value={body} className="h-72 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-sm leading-relaxed text-zinc-900 dark:text-zinc-100" />
    </div>
  );
}
