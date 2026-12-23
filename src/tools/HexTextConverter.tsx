"use client";
import { useMemo, useState } from "react";

export default function HexTextConverter() {
  const [input, setInput] = useState("Hello Toolr");
  const [mode, setMode] = useState<"encode" | "decode">("encode");

  const result = useMemo(() => {
    try {
      if (mode === "encode") {
        const bytes = new TextEncoder().encode(input);
        return { out: Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(" "), err: null };
      }
      const hex = input.replace(/[^0-9a-fA-F]/g, "");
      if (hex.length % 2 !== 0) return { out: "", err: "Hex length must be even." };
      const bytes = new Uint8Array(hex.length / 2);
      for (let i = 0; i < hex.length; i += 2) bytes[i / 2] = parseInt(hex.slice(i, i + 2), 16);
      return { out: new TextDecoder().decode(bytes), err: null };
    } catch (e) {
      return { out: "", err: (e as Error).message };
    }
  }, [input, mode]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button onClick={() => setMode("encode")} className={`rounded-lg px-4 py-1.5 text-xs ${mode === "encode" ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>Text → Hex</button>
        <button onClick={() => setMode("decode")} className={`rounded-lg px-4 py-1.5 text-xs ${mode === "decode" ? "bg-zinc-900 font-medium text-white dark:bg-zinc-100 dark:text-zinc-950" : "border border-zinc-200 bg-white text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"}`}>Hex → Text</button>
      </div>
      {result.err && <p className="text-xs text-red-600 dark:text-red-400">{result.err}</p>}
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={input} onChange={(e) => setInput(e.target.value)} className="h-44 rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
        <textarea readOnly value={result.out} className="h-44 rounded-xl border border-zinc-200 bg-zinc-50 p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900/50" />
      </div>
    </div>
  );
}
