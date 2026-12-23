"use client";
import { useState } from "react";

const BANK: Record<string, string[]> = {
  Behavioral: [
    "Tell me about a technical disagreement and how you resolved it.",
    "Describe a project that missed a deadline and what you changed afterward.",
    "Walk me through your highest-impact accomplishment in the last year.",
    "Tell me about a time you mentored someone through a difficult blocker.",
  ],
  Frontend: [
    "How do you diagnose and fix a slow Largest Contentful Paint (LCP)?",
    "Explain the difference between controlled and uncontrolled inputs in React.",
    "How would you design an accessible modal dialog with keyboard support?",
    "When do you choose CSS Grid over Flexbox?",
  ],
  Backend: [
    "How do you make a webhook consumer idempotent?",
    "Explain database indexing tradeoffs for read-heavy vs write-heavy tables.",
    "How would you rate-limit an API behind multiple stateless instances?",
    "What happens during a graceful shutdown of an HTTP server?",
  ],
  "System Design": [
    "Design a URL shortener handling 10,000 reads/sec.",
    "Design a client-side offline notes app with conflict resolution.",
    "Design a notification queue with retries and dead-letter handling.",
    "Design a file upload pipeline with virus scanning and signed URLs.",
  ],
  Product: [
    "How would you measure success for a new onboarding checklist?",
    "Walk through prioritizing 3 competing roadmap items with limited engineers.",
    "Tell me about an experiment that failed and what you learned.",
  ],
};

export default function InterviewQuestionBank() {
  const [cat, setCat] = useState("Behavioral");
  const [notes, setNotes] = useState("");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {Object.keys(BANK).map((k) => (
          <button
            key={k}
            onClick={() => setCat(k)}
            className={`rounded-lg px-3 py-1.5 text-xs transition ${
              cat === k
                ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950"
                : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
            }`}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="space-y-2">
        {BANK[cat].map((q) => (
          <div key={q} className="rounded-xl border border-zinc-200 bg-white p-4 text-sm text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-200">
            {q}
          </div>
        ))}
      </div>
      <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
        Scratch Notes
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Outline key points for your answers..." className="h-28 w-full rounded-xl border border-zinc-200 bg-white p-3 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
      </label>
    </div>
  );
}
