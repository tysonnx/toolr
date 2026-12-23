"use client";
import { useState } from "react";

export default function UserAgentParser() {
  const [ua, setUa] = useState(() => (typeof navigator === "undefined" ? "" : navigator.userAgent));

  const browser = /Edg\/([\d.]+)/.test(ua)
    ? `Edge ${ua.match(/Edg\/([\d.]+)/)?.[1]}`
    : /Chrome\/([\d.]+)/.test(ua)
    ? `Chrome ${ua.match(/Chrome\/([\d.]+)/)?.[1]}`
    : /Firefox\/([\d.]+)/.test(ua)
    ? `Firefox ${ua.match(/Firefox\/([\d.]+)/)?.[1]}`
    : /Version\/([\d.]+).*Safari/.test(ua)
    ? `Safari ${ua.match(/Version\/([\d.]+)/)?.[1]}`
    : "Unknown";

  const os = /Windows NT/.test(ua)
    ? "Windows"
    : /Mac OS X/.test(ua)
    ? "macOS"
    : /Android/.test(ua)
    ? "Android"
    : /iPhone|iPad/.test(ua)
    ? "iOS"
    : /Linux/.test(ua)
    ? "Linux"
    : "Unknown";

  const device = /Mobile|Android|iPhone/.test(ua) ? "Mobile" : /iPad|Tablet/.test(ua) ? "Tablet" : "Desktop";
  const engine = /Gecko\/.*Firefox/.test(ua) ? "Gecko" : /AppleWebKit/.test(ua) ? "WebKit / Blink" : "Unknown";

  return (
    <div className="space-y-4">
      <textarea value={ua} onChange={(e) => setUa(e.target.value)} className="h-28 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Browser", browser],
          ["Operating System", os],
          ["Device Class", device],
          ["Engine", engine],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
            <p className="text-[11px] text-zinc-500">{k}</p>
            <p className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
