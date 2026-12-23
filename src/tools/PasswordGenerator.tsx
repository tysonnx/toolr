"use client";

import { useState } from "react";
import { Check, Copy, RefreshCw } from "lucide-react";

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMS = "0123456789";
const SYMS = "!@#$%^&*()-_=+[]{}|;:,.<>?";
const AMBIGUOUS = /[Il1O0]/g;

function generatePassword(opts: {
  length: number;
  upper: boolean;
  lower: boolean;
  nums: boolean;
  syms: boolean;
  noAmbiguous: boolean;
}): { value: string; pool: number } {
  let charset = "";
  if (opts.upper) charset += UPPER;
  if (opts.lower) charset += LOWER;
  if (opts.nums) charset += NUMS;
  if (opts.syms) charset += SYMS;
  if (opts.noAmbiguous) charset = charset.replace(AMBIGUOUS, "");
  if (!charset) charset = LOWER + NUMS;

  const limit = Math.floor(0xffffffff / charset.length) * charset.length;
  const buf = new Uint32Array(1);
  let out = "";
  while (out.length < opts.length) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) {
      out += charset[buf[0] % charset.length];
    }
  }
  return { value: out, pool: charset.length };
}

function generateBatch(
  count: number,
  opts: {
    length: number;
    upper: boolean;
    lower: boolean;
    nums: boolean;
    syms: boolean;
    noAmbiguous: boolean;
  }
): { list: string[]; entropy: number } {
  const list: string[] = [];
  let pool = 26;
  for (let i = 0; i < count; i++) {
    const res = generatePassword(opts);
    list.push(res.value);
    pool = res.pool;
  }
  return { list, entropy: Math.round(opts.length * Math.log2(Math.max(pool, 2))) };
}

export default function PasswordGenerator() {
  const [length, setLength] = useState(20);
  const [count, setCount] = useState(1);
  const [upper, setUpper] = useState(true);
  const [lower, setLower] = useState(true);
  const [nums, setNums] = useState(true);
  const [syms, setSyms] = useState(true);
  const [noAmbiguous, setNoAmbiguous] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);
  const [result, setResult] = useState<{ list: string[]; entropy: number }>(() =>
    generateBatch(1, { length: 20, upper: true, lower: true, nums: true, syms: true, noAmbiguous: false })
  );

  const regen = (override?: Partial<{
    length: number;
    count: number;
    upper: boolean;
    lower: boolean;
    nums: boolean;
    syms: boolean;
    noAmbiguous: boolean;
  }>) => {
    const next = {
      length: override?.length ?? length,
      count: override?.count ?? count,
      upper: override?.upper ?? upper,
      lower: override?.lower ?? lower,
      nums: override?.nums ?? nums,
      syms: override?.syms ?? syms,
      noAmbiguous: override?.noAmbiguous ?? noAmbiguous,
    };
    setResult(generateBatch(next.count, next));
  };

  const strengthLabel =
    result.entropy >= 100
      ? "Very strong"
      : result.entropy >= 70
        ? "Strong"
        : result.entropy >= 50
          ? "Fair"
          : "Weak";
  const pct = Math.min(100, Math.round((result.entropy / 128) * 100));

  const copy = async (val: string, idx: number) => {
    await navigator.clipboard.writeText(val);
    setCopiedIdx(idx);
    window.setTimeout(() => setCopiedIdx((i) => (i === idx ? null : i)), 1400);
  };

  return (
    <div className="space-y-5">
      <div className="space-y-4 rounded-2xl border border-stone-200 bg-[#fafaf8] p-5 dark:border-white/[0.08] dark:bg-[#18181b]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="space-y-1.5 text-xs">
            <div className="flex justify-between text-stone-700 dark:text-zinc-300">
              <span>Length</span>
              <span className="font-mono">{length}</span>
            </div>
            <input
              type="range"
              min={8}
              max={64}
              value={length}
              onChange={(e) => {
                const v = Number(e.target.value);
                setLength(v);
                regen({ length: v });
              }}
              className="w-full accent-stone-900 dark:accent-zinc-100"
            />
          </label>

          <label className="space-y-1.5 text-xs">
            <div className="flex justify-between text-stone-700 dark:text-zinc-300">
              <span>Count</span>
              <span className="font-mono">{count}</span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              value={count}
              onChange={(e) => {
                const v = Number(e.target.value);
                setCount(v);
                regen({ count: v });
              }}
              className="w-full accent-stone-900 dark:accent-zinc-100"
            />
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { label: "A–Z", val: upper, set: (v: boolean) => { setUpper(v); regen({ upper: v }); } },
            { label: "a–z", val: lower, set: (v: boolean) => { setLower(v); regen({ lower: v }); } },
            { label: "0–9", val: nums, set: (v: boolean) => { setNums(v); regen({ nums: v }); } },
            { label: "Symbols", val: syms, set: (v: boolean) => { setSyms(v); regen({ syms: v }); } },
            { label: "No ambiguous (Il1O0)", val: noAmbiguous, set: (v: boolean) => { setNoAmbiguous(v); regen({ noAmbiguous: v }); } },
          ].map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => opt.set(!opt.val)}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                opt.val
                  ? "border-stone-900 bg-stone-900 text-stone-50 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                  : "border-stone-200 bg-white text-stone-600 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-400"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-600 dark:text-zinc-400">
            <span>Strength: {strengthLabel}</span>
            <span className="font-mono">{result.entropy} bits</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-stone-900 transition-all dark:bg-zinc-100"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => regen()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-stone-50 transition hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Regenerate
        </button>
      </div>

      <div className="space-y-2">
        {result.list.map((pw, idx) => (
          <div
            key={`${idx}-${pw}`}
            className="flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] px-4 py-3 dark:border-white/[0.08] dark:bg-[#18181b]"
          >
            <code className="min-w-0 flex-1 overflow-x-auto font-mono text-sm text-stone-900 dark:text-zinc-100">
              {pw}
            </code>
            <button
              type="button"
              onClick={() => copy(pw, idx)}
              aria-label="Copy password"
              className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium text-stone-700 hover:border-stone-400 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
            >
              {copiedIdx === idx ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copiedIdx === idx ? "Copied" : "Copy"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
