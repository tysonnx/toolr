"use client";
import { useEffect, useState } from "react";
import { Copy, Check, RefreshCw } from "lucide-react";

export default function TimestampConverter() {
  const [nowSec, setNowSec] = useState(() => Math.floor(Date.now() / 1000));
  const [epochInput, setEpochInput] = useState(() => String(Math.floor(Date.now() / 1000)));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setNowSec(Math.floor(Date.now() / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const numeric = Number(epochInput.trim());
  const isValid = epochInput.trim() !== "" && Number.isFinite(numeric);
  const ms = Math.abs(numeric) > 1e12 ? numeric : numeric * 1000;
  const dateObj = isValid ? new Date(ms) : null;

  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-5 py-4">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-zinc-500">Live Unix Epoch</p>
          <p className="font-mono text-2xl font-bold text-emerald-600 dark:text-emerald-400">{nowSec}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setEpochInput(String(nowSec))}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Use Now
          </button>
          <button
            onClick={() => copy(String(nowSec))}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
          Unix Timestamp (seconds or milliseconds)
        </label>
        <input
          value={epochInput}
          onChange={(e) => setEpochInput(e.target.value)}
          placeholder="1700000000"
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 font-mono text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
        />
      </div>

      {dateObj && !Number.isNaN(dateObj.getTime()) ? (
        <div className="grid gap-3 md:grid-cols-2">
          {[
            ["Local Time", dateObj.toLocaleString()],
            ["UTC / GMT", dateObj.toUTCString()],
            ["ISO 8601", dateObj.toISOString()],
            ["Milliseconds", String(dateObj.getTime())],
          ].map(([label, value]) => (
            <div
              key={label}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 px-4 py-3"
            >
              <p className="text-[10px] uppercase tracking-wider text-zinc-500">{label}</p>
              <p className="mt-1 font-mono text-xs text-zinc-900 dark:text-zinc-100">{value}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-red-600 dark:text-red-400">Enter a valid numeric Unix timestamp.</p>
      )}
    </div>
  );
}