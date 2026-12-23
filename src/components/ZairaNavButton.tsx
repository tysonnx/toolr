"use client";

import { Sparkles } from "lucide-react";

export default function ZairaNavButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new CustomEvent("toolr:open-zaira"))}
      aria-label="Ask Zaira"
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-emerald-200/80 bg-emerald-50/80 px-0 text-sm font-medium text-emerald-700 transition hover:border-emerald-300 hover:bg-emerald-50 sm:w-auto sm:px-3.5 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:border-emerald-500/45 dark:hover:bg-emerald-500/15"
    >
      <Sparkles className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">Ask Zaira</span>
    </button>
  );
}
