"use client";
import { useEffect, useState } from "react";

const ZONES = [
  { label: "UTC", tz: "UTC" },
  { label: "New York", tz: "America/New_York" },
  { label: "Los Angeles", tz: "America/Los_Angeles" },
  { label: "London", tz: "Europe/London" },
  { label: "Berlin", tz: "Europe/Berlin" },
  { label: "Dubai", tz: "Asia/Dubai" },
  { label: "India (IST)", tz: "Asia/Kolkata" },
  { label: "Singapore", tz: "Asia/Singapore" },
  { label: "Tokyo", tz: "Asia/Tokyo" },
  { label: "Sydney", tz: "Australia/Sydney" },
];

export default function WorldClock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    const raf = window.requestAnimationFrame(() => setNow(new Date()));
    return () => {
      window.clearInterval(id);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ZONES.map((z) => {
        const time = now
          ? new Intl.DateTimeFormat("en-GB", { timeZone: z.tz, hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(now)
          : "--:--:--";
        const date = now
          ? new Intl.DateTimeFormat("en-US", { timeZone: z.tz, weekday: "short", month: "short", day: "numeric" }).format(now)
          : "";
        return (
          <div key={z.tz} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
            <p className="text-xs font-medium text-zinc-600 dark:text-zinc-400">{z.label}</p>
            <p className="mt-1 font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{time}</p>
            <p className="mt-0.5 text-[11px] text-zinc-500">{date} • {z.tz}</p>
          </div>
        );
      })}
    </div>
  );
}
