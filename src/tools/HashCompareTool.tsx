"use client";
import { useRef, useState } from "react";
import { Upload, CheckCircle2, XCircle } from "lucide-react";

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export default function HashCompareTool() {
  const [algo, setAlgo] = useState<"SHA-256" | "SHA-512">("SHA-256");
  const [expected, setExpected] = useState("");
  const [actual, setActual] = useState("");
  const [fileName, setFileName] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setFileName(f.name);
    const buf = await f.arrayBuffer();
    const digest = await crypto.subtle.digest(algo, buf);
    setActual(Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join(""));
  };

  const cleanExp = expected.trim().toLowerCase();
  const matched = cleanExp && actual ? timingSafeEqual(cleanExp, actual.toLowerCase()) : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <select value={algo} onChange={(e) => setAlgo(e.target.value as typeof algo)} className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs dark:border-zinc-800 dark:bg-zinc-950">
          <option value="SHA-256">SHA-256</option>
          <option value="SHA-512">SHA-512</option>
        </select>
        <input value={expected} onChange={(e) => setExpected(e.target.value)} placeholder="Paste expected checksum..." className="flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
      </div>
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-6 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <Upload className="mx-auto mb-2 h-5 w-5 text-zinc-500" />
        <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{fileName || "Select a file to compute and verify its checksum locally"}</p>
        <input ref={inputRef} type="file" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>
      {actual && (
        <div className="space-y-2 rounded-xl border border-zinc-200 bg-white p-4 text-xs dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-zinc-500">Computed {algo}</p>
          <code className="block break-all font-mono text-zinc-900 dark:text-zinc-100">{actual}</code>
          {matched !== null && (
            <p className={`inline-flex items-center gap-1.5 pt-2 font-medium ${matched ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>
              {matched ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
              {matched ? "Checksums match — file integrity verified" : "Mismatch — file differs from expected hash"}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
