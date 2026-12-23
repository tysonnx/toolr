"use client";
import { useRef, useState } from "react";
import { Upload, Copy, Check, Download } from "lucide-react";

function extractTextHeuristic(bytes: Uint8Array): string {
  const decoder = new TextDecoder("latin1");
  const raw = decoder.decode(bytes);
  const chunks: string[] = [];
  const tjMatches = raw.match(/\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj/g) || [];
  for (const m of tjMatches) {
    const inner = m.replace(/^\(/, "").replace(/\)\s*Tj$/, "");
    chunks.push(inner.replace(/\\n/g, "\n").replace(/\\r/g, " ").replace(/\\([()\\])/g, "$1"));
  }
  const arrayMatches = raw.match(/\[((?:[^[\]]|\([^)]*\))*)\]\s*TJ/g) || [];
  for (const block of arrayMatches) {
    const parts = block.match(/\(([^()\\]*(?:\\.[^()\\]*)*)\)/g) || [];
    const joined = parts
      .map((p) => p.slice(1, -1).replace(/\\([()\\])/g, "$1"))
      .join("");
    if (joined.trim()) chunks.push(joined);
  }
  return chunks.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

export default function PdfToText() {
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    setFileName(f.name);
    const buf = new Uint8Array(await f.arrayBuffer());
    const extracted = extractTextHeuristic(buf);
    setText(
      extracted ||
        "No uncompressed PDF text streams found. (Compressed FlateDecode or scanned image PDFs require OCR.)"
    );
  };

  const copy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const download = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${fileName.replace(/\.pdf$/i, "") || "extracted"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName || "Upload a PDF to extract plain text locally"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {text && (
        <>
          <div className="flex gap-2">
            <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Text
            </button>
            <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              <Download className="h-3.5 w-3.5" /> Download .txt
            </button>
          </div>
          <textarea readOnly value={text} className="h-72 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        </>
      )}
    </div>
  );
}
