"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function SalaryNegotiationGen() {
  const [recruiter, setRecruiter] = useState("Jordan");
  const [company, setCompany] = useState("Acme Corp");
  const [role, setRole] = useState("Senior Engineer");
  const [offered, setOffered] = useState("$145,000");
  const [target, setTarget] = useState("$160,000");
  const [reason, setReason] = useState("the scope of the role and comparable market benchmarks");
  const [copied, setCopied] = useState(false);

  const email = `Hi ${recruiter},\n\nThank you again for the offer to join ${company} as a ${role}. I'm genuinely excited about the team and what we'll be building together.\n\nAfter reviewing the full compensation package and considering ${reason}, I wanted to ask if there is flexibility to move the base salary from ${offered} to ${target}. If we can get closer to that number, I'd be ready to sign right away.\n\nThank you for working through this with me.\n\nBest,`;

  const copy = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 lg:grid-cols-3 dark:border-zinc-800 dark:bg-zinc-900/50">
        <input value={recruiter} onChange={(e) => setRecruiter(e.target.value)} placeholder="Recruiter" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={offered} onChange={(e) => setOffered(e.target.value)} placeholder="Current offer" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={target} onChange={(e) => setTarget(e.target.value)} placeholder="Target offer" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Justification" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      </div>
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex justify-end">
          <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Email
          </button>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">{email}</pre>
      </div>
    </div>
  );
}
