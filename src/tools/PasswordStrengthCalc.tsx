"use client";
import { useMemo, useState } from "react";

export default function PasswordStrengthCalc() {
  const [pw, setPw] = useState("");

  const stats = useMemo(() => {
    let pool = 0;
    if (/[a-z]/.test(pw)) pool += 26;
    if (/[A-Z]/.test(pw)) pool += 26;
    if (/[0-9]/.test(pw)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
    const entropy = pw.length && pool ? pw.length * Math.log2(pool) : 0;
    const label = entropy < 36 ? "Weak" : entropy < 60 ? "Moderate" : entropy < 80 ? "Strong" : "Very Strong";
    const checks = [
      ["12+ characters", pw.length >= 12],
      ["Lowercase letters", /[a-z]/.test(pw)],
      ["Uppercase letters", /[A-Z]/.test(pw)],
      ["Numbers", /[0-9]/.test(pw)],
      ["Symbols", /[^a-zA-Z0-9]/.test(pw)],
    ] as const;
    return { entropy, label, checks };
  }, [pw]);

  return (
    <div className="space-y-4">
      <input
        type="password"
        value={pw}
        onChange={(e) => setPw(e.target.value)}
        placeholder="Test password entropy locally (never sent anywhere)..."
        autoComplete="off"
        className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/50">
          <p className="text-xs text-zinc-500">Estimated Entropy</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-zinc-900 dark:text-zinc-100">{stats.entropy.toFixed(1)} bits</p>
          <p className="text-xs text-zinc-500">{pw ? stats.label : "Enter a password"}</p>
        </div>
        <div className="space-y-1.5 rounded-xl border border-zinc-200 bg-white p-4 text-xs dark:border-zinc-800 dark:bg-zinc-950">
          {stats.checks.map(([label, ok]) => (
            <div key={label} className="flex justify-between">
              <span className="text-zinc-600 dark:text-zinc-400">{label}</span>
              <span className={ok ? "font-medium text-emerald-600 dark:text-emerald-400" : "text-zinc-400"}>{ok ? "Yes" : "No"}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
