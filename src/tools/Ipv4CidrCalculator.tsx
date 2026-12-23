"use client";
import { useMemo, useState } from "react";

function ipToInt(ip: string): number | null {
  const parts = ip.trim().split(".").map(Number);
  if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) return null;
  return (((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0);
}

function intToIp(n: number): string {
  return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
}

export default function Ipv4CidrCalculator() {
  const [cidr, setCidr] = useState("192.168.1.10/24");

  const info = useMemo(() => {
    const [ipStr, prefixStr] = cidr.split("/");
    const ip = ipToInt(ipStr || "");
    const prefix = Number(prefixStr);
    if (ip === null || Number.isNaN(prefix) || prefix < 0 || prefix > 32) return null;
    const mask = prefix === 0 ? 0 : ((~0 << (32 - prefix)) >>> 0);
    const network = (ip & mask) >>> 0;
    const broadcast = (network | (~mask >>> 0)) >>> 0;
    const total = Math.pow(2, 32 - prefix);
    const usable = prefix >= 31 ? total : Math.max(0, total - 2);
    return {
      network: intToIp(network),
      broadcast: intToIp(broadcast),
      mask: intToIp(mask),
      first: prefix >= 31 ? intToIp(network) : intToIp(network + 1),
      last: prefix >= 31 ? intToIp(broadcast) : intToIp(broadcast - 1),
      total,
      usable,
    };
  }, [cidr]);

  return (
    <div className="space-y-4">
      <input value={cidr} onChange={(e) => setCidr(e.target.value)} placeholder="e.g. 10.0.0.0/16" className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 font-mono text-sm text-zinc-900 dark:text-zinc-100" />
      {info ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["Network Address", info.network],
            ["Broadcast Address", info.broadcast],
            ["Subnet Mask", info.mask],
            ["First Usable Host", info.first],
            ["Last Usable Host", info.last],
            ["Total / Usable Hosts", `${info.total.toLocaleString()} / ${info.usable.toLocaleString()}`],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
              <p className="text-[11px] text-zinc-500">{k}</p>
              <p className="mt-1 font-mono text-sm font-bold text-emerald-700 dark:text-emerald-300">{v}</p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-xs text-red-600 dark:text-red-400">Enter a valid IPv4 CIDR notation like 192.168.1.0/24</p>
      )}
    </div>
  );
}
