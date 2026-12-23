"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, Loader2, Upload } from "lucide-react";
import { consumePendingFile } from "@/lib/pipeline";

const LANGUAGES = [
  { code: "eng", label: "English" },
  { code: "spa", label: "Spanish" },
  { code: "fra", label: "French" },
  { code: "deu", label: "German" },
  { code: "hin", label: "Hindi" },
  { code: "por", label: "Portuguese" },
  { code: "ita", label: "Italian" },
  { code: "jpn", label: "Japanese" },
];

export default function OcrExtractText() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [lang, setLang] = useState("eng");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [pct, setPct] = useState(0);
  const [text, setText] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const selectFile = (f: File | undefined) => {
    if (!f) return;
    setFile(f);
    setText("");
    setError("");
    setStatus("");
    setPct(0);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(f);
    });
  };

  useEffect(() => {
    const pending = consumePendingFile();
    if (pending && pending.type.startsWith("image/")) {
      queueMicrotask(() => selectFile(pending));
    }
  }, []);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const runOcr = async () => {
    if (!file) return;
    setBusy(true);
    setError("");
    setText("");
    setPct(0);
    setStatus("Loading Tesseract worker...");

    try {
      const { createWorker } = await import("tesseract.js");
      const worker = await createWorker(lang, 1, {
        logger: (m) => {
          if (m.status) setStatus(m.status);
          if (typeof m.progress === "number") {
            setPct(Math.round(m.progress * 100));
          }
        },
      });
      try {
        const { data } = await worker.recognize(file);
        setText(data.text.trim());
        setPct(100);
        setStatus("Complete");
      } finally {
        await worker.terminate();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "OCR failed.");
      setStatus("");
    } finally {
      setBusy(false);
    }
  };

  const copyText = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const downloadTxt = () => {
    if (!text) return;
    const base = (file?.name ?? "image").replace(/\.[^.]+$/, "");
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${base}-ocr.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-stone-300 bg-stone-100/70 p-6 text-center transition hover:border-stone-500 dark:border-white/[0.14] dark:bg-[#18181b] dark:hover:border-white/[0.3]"
      >
        <Upload className="mx-auto mb-2 h-5 w-5 text-stone-500 dark:text-zinc-400" />
        <p className="text-sm font-medium text-stone-800 dark:text-zinc-200">
          {file ? file.name : "Select an image to extract text (OCR)"}
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
          Runs locally via tesseract.js Web Worker. Language data loads only when invoked.
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => selectFile(e.target.files?.[0])}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
        <label className="inline-flex items-center gap-2 text-xs text-stone-600 dark:text-zinc-400">
          Language
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-stone-900 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
          >
            {LANGUAGES.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          disabled={!file || busy}
          onClick={() => void runOcr()}
          className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-4 py-2 text-xs font-medium text-stone-50 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950"
        >
          {busy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Extract Text
        </button>
      </div>

      {(busy || pct > 0) && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-zinc-400">
            <span className="capitalize">{status}</span>
            <span className="font-mono">{pct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200 dark:bg-white/[0.08]">
            <div
              className="h-full rounded-full bg-stone-900 transition-all dark:bg-zinc-100"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      {error && (
        <p className="rounded-xl border border-stone-300 bg-stone-100 px-3.5 py-2 text-xs text-stone-800 dark:border-white/[0.14] dark:bg-[#18181b] dark:text-zinc-200">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {previewUrl && (
          <div className="flex items-center justify-center rounded-2xl border border-stone-200 bg-[#fafaf8] p-3 dark:border-white/[0.08] dark:bg-[#18181b]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="OCR source"
              className="max-h-96 w-auto rounded-lg"
            />
          </div>
        )}

        <div className={`space-y-2 ${previewUrl ? "" : "lg:col-span-2"}`}>
          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              disabled={!text}
              onClick={() => void copyText()}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-[#fafaf8] px-3 py-1.5 text-xs font-medium text-stone-700 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-300"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              disabled={!text}
              onClick={downloadTxt}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-200 bg-[#fafaf8] px-3 py-1.5 text-xs font-medium text-stone-700 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-300"
            >
              <Download className="h-3.5 w-3.5" /> Download .txt
            </button>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={14}
            placeholder="Extracted text appears here..."
            className="w-full rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 font-mono text-xs leading-relaxed text-stone-900 outline-none focus:border-stone-500 dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-100"
          />
        </div>
      </div>
    </div>
  );
}
