"use client";
import { useRef, useState } from "react";
import { Upload, CheckCircle2, XCircle } from "lucide-react";

const PORTALS = [
  { name: "Strict Campus / Gov Portal", maxKb: 250, formats: [".pdf"] },
  { name: "Workday ATS", maxKb: 5120, formats: [".pdf", ".docx", ".doc", ".txt"] },
  { name: "Greenhouse ATS", maxKb: 2048, formats: [".pdf", ".docx", ".doc", ".rtf", ".txt"] },
  { name: "Lever ATS", maxKb: 5120, formats: [".pdf", ".docx", ".doc"] },
  { name: "LinkedIn Easy Apply", maxKb: 2048, formats: [".pdf", ".docx", ".doc"] },
  { name: "Indeed", maxKb: 5120, formats: [".pdf", ".docx", ".doc", ".txt"] },
];

export default function ResumeFileSizeChecker() {
  const [file, setFile] = useState<{ name: string; sizeKb: number; ext: string } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined) => {
    if (!f) return;
    const ext = "." + (f.name.split(".").pop()?.toLowerCase() || "");
    setFile({ name: f.name, sizeKb: f.size / 1024, ext });
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-7 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{file ? `${file.name} (${file.sizeKb.toFixed(1)} KB)` : "Drop your resume file to check ATS portal upload limits"}</p>
        <input ref={inputRef} type="file" accept=".pdf,.doc,.docx,.txt,.rtf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {file && (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {PORTALS.map((p) => {
            const ok = file.sizeKb <= p.maxKb && p.formats.includes(file.ext);
            return (
              <div key={p.name} className="flex items-center justify-between rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-xs">
                <div>
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">{p.name}</p>
                  <p className="text-[11px] text-zinc-500">Max {p.maxKb >= 1024 ? `${(p.maxKb / 1024).toFixed(0)} MB` : `${p.maxKb} KB`} • {p.formats.join(", ")}</p>
                </div>
                {ok ? <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" /> : <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
