"use client";

import { Monitor } from "lucide-react";

const DESKTOP_DETAILS: Record<
  string,
  { scope: string; note: string; items?: Array<{ label: string; group: "SAFE" | "REVIEW"; reason: string }> }
> = {
  "smart-system-cleaner": {
    scope: "Requires Tauri Desktop Wrapper (Windows / macOS / Linux)",
    note: "Moves files to OS Trash first and supports Undo Last Clean. Never deletes permanently without confirmation.",
    items: [
      { label: "Browser & App Caches", group: "SAFE", reason: "Rebuilt automatically when apps reopen." },
      { label: "Temp & Crash Logs", group: "SAFE", reason: "Temporary diagnostic artifacts." },
      { label: "Old Downloads (> 90 days)", group: "REVIEW", reason: "May contain installers or documents you still want." },
      { label: "Build Artifacts (node_modules / target)", group: "REVIEW", reason: "Re-downloadable, but slows offline rebuilds." },
    ],
  },
};

export default function DesktopOnlyPreview({
  slug,
  name,
  description,
}: {
  slug: string;
  name: string;
  description: string;
}) {
  const detail = DESKTOP_DETAILS[slug];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-stone-200 bg-[#fafaf8] p-6 dark:border-white/[0.08] dark:bg-[#18181b]">
        <div className="flex items-start gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-stone-300 bg-stone-100 text-stone-700 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-zinc-200">
            <Monitor className="h-5 w-5" />
          </span>
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-base font-semibold text-stone-900 dark:text-zinc-100">
                {name}
              </h2>
              <span className="rounded-full border border-stone-300 bg-stone-100 px-2.5 py-0.5 text-xs font-medium text-stone-700 dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-zinc-300">
                Desktop Only · Tauri
              </span>
            </div>
            <p className="text-sm text-stone-600 dark:text-zinc-400">{description}</p>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              {detail?.scope ??
                "Web browsers sandbox OS-level controls. This utility executes natively inside the Toolr Tauri desktop build."}
            </p>
            {detail?.note && (
              <p className="text-xs text-stone-500 dark:text-zinc-400">{detail.note}</p>
            )}
          </div>
        </div>
      </div>

      {detail?.items && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {detail.items.map((item) => (
            <div
              key={item.label}
              className="space-y-1 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-stone-900 dark:text-zinc-100">
                  {item.label}
                </p>
                <span className="rounded-full border border-stone-300 bg-stone-100 px-2 py-0.5 font-mono text-xs text-stone-700 dark:border-white/[0.12] dark:bg-white/[0.06] dark:text-zinc-300">
                  {item.group}
                </span>
              </div>
              <p className="text-xs text-stone-500 dark:text-zinc-400">{item.reason}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
