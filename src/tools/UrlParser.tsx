"use client";
import { useMemo, useState } from "react";

export default function UrlParser() {
  const [raw, setRaw] = useState("https://toolr.pages.dev/tools/json?mode=pretty&sort=true#top");

  const parsed = useMemo(() => {
    try {
      const u = new URL(raw);
      return {
        valid: true as const,
        protocol: u.protocol,
        host: u.host,
        pathname: u.pathname,
        hash: u.hash || "—",
        params: Array.from(u.searchParams.entries()),
      };
    } catch {
      return { valid: false as const };
    }
  }, [raw]);

  return (
    <div className="space-y-4">
      <input
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        placeholder="https://example.com?key=value"
        className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 font-mono text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
      />
      {!parsed.valid ? (
        <p className="text-xs text-red-600 dark:text-red-400">Enter a valid absolute URL (including https://).</p>
      ) : (
        <div className="space-y-3">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {[
              ["Protocol", parsed.protocol],
              ["Host", parsed.host],
              ["Path", parsed.pathname],
              ["Hash", parsed.hash],
            ].map(([label, val]) => (
              <div key={label} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-3.5 py-2.5">
                <p className="text-[10px] uppercase tracking-wider text-zinc-500">{label}</p>
                <code className="font-mono text-xs text-emerald-700 dark:text-emerald-300">{val}</code>
              </div>
            ))}
          </div>
          {parsed.params.length > 0 && (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 space-y-1.5">
              <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Query Parameters</p>
              {parsed.params.map(([k, v], i) => (
                <div key={i} className="flex justify-between border-b border-zinc-900 py-1 font-mono text-xs last:border-b-0">
                  <span className="text-zinc-700 dark:text-zinc-300">{k}</span>
                  <span className="text-emerald-600 dark:text-emerald-400">{v}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}