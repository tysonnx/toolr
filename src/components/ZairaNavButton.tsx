"use client";

import { Sparkles } from "lucide-react";

export default function ZairaNavButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("toolr:open-zaira"))}
      aria-label="Ask Zaira"
      className="inline-flex h-10 w-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-0 text-xs font-medium text-[#4F46E5] transition hover:border-[#4F46E5]/60 sm:w-auto sm:px-3.5 dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8] dark:hover:border-[#6366F1]/60"
    >
      <Sparkles className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">Zaira</span>
    </button>
  );
}
