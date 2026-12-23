"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function LinkedInHeadlineBio() {
  const [role, setRole] = useState("Senior Full-Stack Engineer");
  const [specialty, setSpecialty] = useState("TypeScript, Next.js & Scalable APIs");
  const [proof, setProof] = useState("Helped ship products used by 2M+ users");
  const [about, setAbout] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const headline = `${role} | ${specialty} | ${proof}`;
  const headlineOk = headline.length <= 220;
  const aboutOk = about.length <= 2600;

  const copy = async (text: string, k: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(k);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-3">
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={specialty} onChange={(e) => setSpecialty(e.target.value)} placeholder="Core Stack / Niche" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={proof} onChange={(e) => setProof(e.target.value)} placeholder="Proof / Impact" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
      </div>
      <div className="space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
        <div className="flex items-center justify-between text-xs">
          <span className={headlineOk ? "text-emerald-400" : "text-red-400"}>Headline ({headline.length}/220)</span>
          <button onClick={() => copy(headline, "h")} className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300">{copied === "h" ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
        </div>
        <p className="text-sm text-zinc-900 dark:text-zinc-100">{headline}</p>
      </div>
      <div className="space-y-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
        <div className="flex items-center justify-between text-xs">
          <span className={aboutOk ? "text-emerald-400" : "text-red-400"}>About Bio ({about.length}/2600)</span>
          <button onClick={() => copy(about, "a")} className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300">{copied === "a" ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
        </div>
        <textarea value={about} onChange={(e) => setAbout(e.target.value)} placeholder="Draft your LinkedIn About section here..." className="h-44 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-3 text-xs text-zinc-900 dark:text-zinc-100" />
      </div>
    </div>
  );
}
