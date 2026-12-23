"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function PortfolioBioGenerator() {
  const [name, setName] = useState("Alex Rivera");
  const [title, setTitle] = useState("Software Engineer");
  const [location, setLocation] = useState("San Francisco");
  const [work, setWork] = useState("web apps, design systems, and developer tools");
  const [copied, setCopied] = useState<string | null>(null);

  const bios = [
    ["Short (X / GitHub)", `${title} based in ${location}. Building ${work}.`],
    ["Medium (Portfolio)", `${name} is a ${title.toLowerCase()} in ${location} specializing in ${work}. Previously shipped reliable production systems across startups and growth teams.`],
    ["Speaker Bio", `${name} is a ${title} from ${location} focused on ${work}. Over the years, ${name.split(" ")[0]} has helped engineering teams simplify architecture, improve reliability, and ship faster.`],
  ];

  const copy = async (label: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-2 dark:border-zinc-800 dark:bg-zinc-900/50">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Location" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={work} onChange={(e) => setWork(e.target.value)} placeholder="Focus areas" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      </div>
      <div className="space-y-3">
        {bios.map(([label, text]) => (
          <div key={label} className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center justify-between text-xs text-zinc-500">
              <span>{label}</span>
              <button onClick={() => copy(label, text)} className="inline-flex items-center gap-1 text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white">
                {copied === label ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy
              </button>
            </div>
            <p className="text-sm leading-relaxed text-zinc-800 dark:text-zinc-200">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
