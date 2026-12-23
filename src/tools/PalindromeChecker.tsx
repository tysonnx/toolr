"use client";
import { useState } from "react";

export default function PalindromeChecker() {
  const [a, setA] = useState("Never odd or even");
  const [b, setB] = useState("listen");
  const [c, setC] = useState("silent");

  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const na = norm(a);
  const isPal = na.length > 0 && na === Array.from(na).reverse().join("");
  const isAnagram = norm(b).length > 0 && Array.from(norm(b)).sort().join("") === Array.from(norm(c)).sort().join("");

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Palindrome Checker</p>
        <input value={a} onChange={(e) => setA(e.target.value)} className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        <p className={`text-sm font-medium ${isPal ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-500"}`}>{isPal ? "Yes — valid palindrome" : "Not a palindrome"}</p>
      </div>
      <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 dark:border-zinc-800 dark:bg-zinc-900/50">
        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Anagram Checker</p>
        <div className="grid grid-cols-2 gap-2">
          <input value={b} onChange={(e) => setB(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
          <input value={c} onChange={(e) => setC(e.target.value)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100" />
        </div>
        <p className={`text-sm font-medium ${isAnagram ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-500"}`}>{isAnagram ? "Yes — exact anagrams" : "Not anagrams"}</p>
      </div>
    </div>
  );
}
