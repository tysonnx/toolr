"use client";
import { useState } from "react";

const ZONES = ["America/Los_Angeles", "America/New_York", "Europe/London", "Europe/Berlin", "Asia/Kolkata", "Asia/Tokyo"];

export default function MeetingTimeFinder() {
  const [tzA, setTzA] = useState("America/New_York");
  const [tzB, setTzB] = useState("Europe/London");
  const [tzC, setTzC] = useState("Asia/Kolkata");

  const ref = new Date("2026-12-23T00:00:00Z");
  const hourIn = (tz: string, utcHour: number) => {
    const dt = new Date(ref.getTime() + utcHour * 3600000);
    return Number(new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", hour12: false }).format(dt));
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          [tzA, setTzA],
          [tzB, setTzB],
          [tzC, setTzC],
        ].map(([val, set], idx) => (
          <select key={idx} value={val as string} onChange={(e) => (set as (v: string) => void)(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100">
            {ZONES.map((z) => <option key={z} value={z}>{z}</option>)}
          </select>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-1.5">
        {Array.from({ length: 24 }, (_, utcH) => {
          const ha = hourIn(tzA, utcH);
          const hb = hourIn(tzB, utcH);
          const hc = hourIn(tzC, utcH);
          const isWork = (h: number) => h >= 9 && h <= 17;
          const allWork = isWork(ha) && isWork(hb) && isWork(hc);
          return (
            <div key={utcH} className={`grid grid-cols-4 rounded-lg border px-3 py-1.5 font-mono text-xs ${allWork ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200" : "border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400"}`}>
              <span>{String(utcH).padStart(2, "0")}:00 UTC</span>
              <span>{String(ha).padStart(2, "0")}:00</span>
              <span>{String(hb).padStart(2, "0")}:00</span>
              <span>{String(hc).padStart(2, "0")}:00</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
