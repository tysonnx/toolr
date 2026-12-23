"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

type TemplateType = "cold" | "referral" | "followup" | "thankyou";

export default function ColdEmailTemplateGen() {
  const [type, setType] = useState<TemplateType>("cold");
  const [recipient, setRecipient] = useState("Jordan");
  const [company, setCompany] = useState("Acme Cloud");
  const [role, setRole] = useState("Full-Stack Engineer");
  const [me, setMe] = useState("Alex Rivera");
  const [proof, setProof] = useState("built TypeScript/Next.js products serving 2M+ users");
  const [copied, setCopied] = useState(false);

  const templates: Record<TemplateType, { subject: string; body: string }> = {
    cold: {
      subject: `${role} at ${company} — quick intro`,
      body: `Hi ${recipient},\n\nI noticed ${company} is hiring a ${role}. I have ${proof}, and I would love to contribute to what your team is shipping next.\n\nIf you have 10 minutes this week, I would appreciate a quick chat — otherwise happy to send my resume directly.\n\nBest,\n${me}`,
    },
    referral: {
      subject: `Quick referral ask: ${role} at ${company}`,
      body: `Hi ${recipient},\n\nHope you are doing well! I saw an opening for ${role} at ${company}. Given that I have ${proof}, I think it is a strong match.\n\nWould you be comfortable referring me? No pressure at all — I can share the job link and my resume right away.\n\nThanks so much,\n${me}`,
    },
    followup: {
      subject: `Following up on my ${role} application`,
      body: `Hi ${recipient},\n\nI wanted to briefly follow up on my application for the ${role} position at ${company}. I remain very excited about the team and my background where I ${proof}.\n\nPlease let me know if I can share any additional work samples or context.\n\nBest regards,\n${me}`,
    },
    thankyou: {
      subject: `Thank you for the ${role} conversation`,
      body: `Hi ${recipient},\n\nThank you for taking the time to speak with me about the ${role} role at ${company}. Our discussion reinforced how well my experience (${proof}) aligns with your upcoming priorities.\n\nLooking forward to staying in touch about next steps.\n\nWarmly,\n${me}`,
    },
  };

  const t = templates[type];
  const copy = async () => {
    await navigator.clipboard.writeText(`Subject: ${t.subject}\n\n${t.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["cold", "Cold Recruiter Email"],
            ["referral", "Referral Request"],
            ["followup", "Application Follow-Up"],
            ["thankyou", "Post-Interview Thank You"],
          ] as const
        ).map(([k, label]) => (
          <button key={k} onClick={() => setType(k)} className={`rounded-lg px-3 py-1.5 text-xs ${type === k ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <input value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Recipient" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={me} onChange={(e) => setMe(e.target.value)} placeholder="Your Name" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={proof} onChange={(e) => setProof(e.target.value)} placeholder="1-line proof / achievement" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 sm:col-span-2 lg:col-span-4" />
      </div>
      <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5">
        <div className="flex items-center justify-between gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-3">
          <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">Subject: {t.subject}</p>
          <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Email
          </button>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">{t.body}</pre>
      </div>
    </div>
  );
}
