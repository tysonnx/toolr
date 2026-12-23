"use client";
import { useState } from "react";

export default function IpBinaryConverter() {
  const [ip, setIp] = useState("192.168.1.1");
  const octets = ip.trim().split(".").map(Number);
  const valid = octets.length === 4 && octets.every((o) => !Number.isNaN(o) && o >= 0 && o <= 255);
  const dec = valid ? (((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0) : 0;

  return (
    <div className="space-y-4">
      <input value={ip} onChange={(e) => setIp(e.target.value)} className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 font-mono text-sm dark:border-zinc-800 dark:bg-zinc-950" />
      {valid ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 sm:col-span-3 dark:border-zinc-800 dark:bg-zinc-900/50"><p className="text-xs text-zinc-500">Binary</p><p className="mt-1 break-all font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">{octets.map((o) => o.toString(2).padStart(8, "0")).join(".")}</p></div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"><p className="text-xs text-zinc-500">Integer</p><p className="mt-1 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">{dec}</p></div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"><p className="text-xs text-zinc-500">Hex</p><p className="mt-1 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">0x{dec.toString(16).toUpperCase().padStart(8, "0")}</p></div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50"><p className="text-xs text-zinc-500">Range</p><p className="mt-1 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">{octets[0] === 10 || (octets[0] === 192 && octets[1] === 168) || (octets[0] === 172 && octets[1] >= 16 && octets[1] <= 31) ? "Private (RFC 1918)" : "Public / Special"}</p></div>
        </div>
      ) : (
        <p className="text-xs text-red-600 dark:text-red-400">Enter a valid IPv4 address.</p>
      )}
    </div>
  );
}
