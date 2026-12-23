"use client";
import { useState } from "react";

export default function SubnetMaskConverter() {
  const [prefix, setPrefix] = useState(24);
  const maskInt = prefix === 0 ? 0 : ((~0 << (32 - prefix)) >>> 0);
  const wildInt = (~maskInt) >>> 0;
  const toDotted = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
  const bin = [(maskInt >>> 24) & 255, (maskInt >>> 16) & 255, (maskInt >>> 8) & 255, maskInt & 255]
    .map((o) => o.toString(2).padStart(8, "0"))
    .join(".");

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <label className="block space-y-2 text-xs text-zinc-600 dark:text-zinc-400">
        CIDR Prefix Length: <span className="font-mono text-base font-bold text-emerald-600 dark:text-emerald-400">/{prefix}</span>
        <input type="range" min={0} max={32} value={prefix} onChange={(e) => setPrefix(Number(e.target.value))} className="w-full accent-emerald-500" />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Subnet Mask</p><p className="mt-1 font-mono text-lg font-bold text-emerald-700 dark:text-emerald-300">{toDotted(maskInt)}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4"><p className="text-[11px] text-zinc-500">Wildcard Mask</p><p className="mt-1 font-mono text-lg font-bold text-zinc-900 dark:text-zinc-100">{toDotted(wildInt)}</p></div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 sm:col-span-2"><p className="text-[11px] text-zinc-500">Binary Representation</p><p className="mt-1 font-mono text-xs text-emerald-600 dark:text-emerald-400 break-all">{bin}</p></div>
      </div>
    </div>
  );
}
