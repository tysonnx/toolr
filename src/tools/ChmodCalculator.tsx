"use client";
import { useMemo, useState } from "react";

const ROLES = ["Owner", "Group", "Public"] as const;
const PERMS = [
  { key: "r", label: "Read", val: 4 },
  { key: "w", label: "Write", val: 2 },
  { key: "x", label: "Execute", val: 1 },
] as const;

export default function ChmodCalculator() {
  const [bits, setBits] = useState([7, 5, 5]);

  const toggle = (roleIdx: number, permVal: number) => {
    setBits((prev) => prev.map((b, i) => (i === roleIdx ? b ^ permVal : b)));
  };

  const result = useMemo(() => {
    const octal = bits.join("");
    const symbolic = bits
      .map((b) => `${b & 4 ? "r" : "-"}${b & 2 ? "w" : "-"}${b & 1 ? "x" : "-"}`)
      .join("");
    return { octal, symbolic, cmd: `chmod ${octal} file.sh` };
  }, [bits]);

  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        {ROLES.map((role, rIdx) => (
          <div key={role} className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 space-y-2.5">
            <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{role}</p>
            {PERMS.map((p) => (
              <label key={p.key} className="flex cursor-pointer items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
                <span>{p.label}</span>
                <input
                  type="checkbox"
                  checked={(bits[rIdx] & p.val) !== 0}
                  onChange={() => toggle(rIdx, p.val)}
                  className="accent-emerald-500"
                />
              </label>
            ))}
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 text-center">
          <p className="text-[10px] uppercase text-zinc-500">Octal</p>
          <p className="font-mono text-xl font-bold text-emerald-600 dark:text-emerald-400">{result.octal}</p>
        </div>
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 text-center">
          <p className="text-[10px] uppercase text-zinc-500">Symbolic</p>
          <p className="font-mono text-lg font-bold text-zinc-900 dark:text-zinc-100">{result.symbolic}</p>
        </div>
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3.5 text-center">
          <p className="text-[10px] uppercase text-zinc-500">Command</p>
          <code className="font-mono text-xs text-emerald-700 dark:text-emerald-300">{result.cmd}</code>
        </div>
      </div>
    </div>
  );
}