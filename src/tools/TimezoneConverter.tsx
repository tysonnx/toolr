"use client";
import { useState } from "react";

const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Paris",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Sydney",
];

export default function TimezoneConverter() {
  const [dateTime, setDateTime] = useState("2026-12-23T14:00");
  const [sourceTz, setSourceTz] = useState("UTC");

  const parsed = new Date(`${dateTime}:00Z`);

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Reference Date & Time (interpreted as UTC)
          <input type="datetime-local" value={dateTime} onChange={(e) => setDateTime(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        </label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          Highlight Zone
          <select value={sourceTz} onChange={(e) => setSourceTz(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100">
            {TIMEZONES.map((tz) => <option key={tz} value={tz}>{tz}</option>)}
          </select>
        </label>
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {TIMEZONES.map((tz) => {
          const text = Number.isNaN(parsed.getTime())
            ? "Invalid date"
            : new Intl.DateTimeFormat("en-US", {
                timeZone: tz,
                weekday: "short",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }).format(parsed);
          return (
            <div key={tz} className={`rounded-xl border p-3 ${tz === sourceTz ? "border-emerald-500/60 bg-emerald-500/10" : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"}`}>
              <p className="text-[10px] text-zinc-500">{tz}</p>
              <p className="mt-1 font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">{text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
