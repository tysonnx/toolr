"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function ElevatorPitchBuilder() {
  const [name, setName] = useState("Alex Rivera");
  const [role, setRole] = useState("full-stack engineer");
  const [focus, setFocus] = useState("TypeScript and web performance");
  const [proof, setProof] = useState("cutting checkout latency in half for 2M+ monthly users");
  const [goal, setGoal] = useState("join a product-focused team building reliable developer tools");
  const [copied, setCopied] = useState(false);

  const pitch = `Hi, I'm ${name}, a ${role} focused on ${focus}. Most recently, I worked on ${proof}. Next, I'm looking to ${goal}.`;
  const words = pitch.trim().split(/\s+/).length;
  const seconds = Math.round((words / 140) * 60);

  const copy = async () => {
    await navigator.clipboard.writeText(pitch);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="grid gap-3 sm:grid-cols-2">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={focus} onChange={(e) => setFocus(e.target.value)} placeholder="Core focus" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={proof} onChange={(e) => setProof(e.target.value)} placeholder="Recent result" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="What you want next" className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      </div>
      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-sm leading-relaxed text-zinc-900 dark:text-zinc-100">{pitch}</p>
        <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
          <span>{words} words • ~{seconds}s spoken</span>
          <button onClick={copy} className="inline-flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy
          </button>
        </div>
      </div>
    </div>
  );
}
