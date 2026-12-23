"use client";
import { useMemo, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

const SAMPLE = `Alex Rivera
alex@example.com | +1 555-234-5678 | linkedin.com/in/alexrivera

SUMMARY
Full-stack engineer with 5 years experience building scalable web applications.

EXPERIENCE
Senior Engineer | Acme Corp | 2023 - Present
- Reduced API latency by 42% serving 2M monthly users.
- Led team of 4 engineers to ship billing v2 generating $1.2M ARR.

SKILLS
TypeScript, React, Next.js, Node.js, PostgreSQL, AWS

EDUCATION
B.S. Computer Science | 2020`;

export default function AtsResumeScanner() {
  const [text, setText] = useState(SAMPLE);

  const report = useMemo(() => {
    const checks = [
      { label: "Email address detected", pass: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/.test(text), weight: 15 },
      { label: "Phone number detected", pass: /(\+?\d[\d\s\-()]{7,}\d)/.test(text), weight: 10 },
      { label: "LinkedIn / GitHub / Portfolio link", pass: /(linkedin|github|portfolio|https?:\/\/)/i.test(text), weight: 10 },
      { label: "Standard Experience section", pass: /\b(experience|employment|work history)\b/i.test(text), weight: 15 },
      { label: "Standard Education section", pass: /\beducation\b/i.test(text), weight: 10 },
      { label: "Skills section present", pass: /\bskills\b/i.test(text), weight: 10 },
      { label: "Quantified numbers / % / $ metrics (3+)", pass: (text.match(/\d+%|\$\d+|\d+x|\d+\+/gi) || []).length >= 3, weight: 15 },
      { label: "Ideal length (250–1,200 words)", pass: (() => { const w = text.trim().split(/\s+/).filter(Boolean).length; return w >= 250 && w <= 1200; })(), weight: 10 },
      { label: "No fancy Unicode icons breaking parsers", pass: !/[\u2600-\u27BF\u{1F300}-\u{1FAFF}]/u.test(text), weight: 5 },
    ];
    const score = checks.reduce((s, c) => s + (c.pass ? c.weight : 0), 0);
    return { checks, score };
  }, [text]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste your resume text here to audit ATS compatibility..."
        className="h-[28rem] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200"
      />
      <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">ATS Compatibility Score</p>
            <p className={`font-mono text-5xl font-bold ${report.score >= 80 ? "text-emerald-600 dark:text-emerald-400" : report.score >= 60 ? "text-amber-600 dark:text-amber-400" : "text-red-600 dark:text-red-400"}`}>{report.score}<span className="text-lg text-zinc-500">/100</span></p>
          </div>
          <span className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1 text-[11px] text-zinc-600 dark:text-zinc-400">Local analysis</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
          <div className={`h-full transition-all ${report.score >= 80 ? "bg-emerald-600 dark:bg-emerald-500" : report.score >= 60 ? "bg-amber-400" : "bg-red-400"}`} style={{ width: `${report.score}%` }} />
        </div>
        <div className="space-y-2">
          {report.checks.map((c) => (
            <div key={c.label} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-xs">
              <span className="inline-flex items-center gap-2 text-zinc-800 dark:text-zinc-200">
                {c.pass ? <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> : <XCircle className="h-4 w-4 text-red-600 dark:text-red-400" />}
                {c.label}
              </span>
              <span className="font-mono text-[11px] text-zinc-500">+{c.weight}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
