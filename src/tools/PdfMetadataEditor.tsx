"use client";
import { useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import { Upload, Download } from "lucide-react";

export default function PdfMetadataEditor() {
  const [bytes, setBytes] = useState<ArrayBuffer | null>(null);
  const [fileName, setFileName] = useState("");
  const [pages, setPages] = useState(0);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [subject, setSubject] = useState("");
  const [keywords, setKeywords] = useState("");
  const [creator, setCreator] = useState("");
  const [producer, setProducer] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const load = async (f: File | undefined) => {
    if (!f) return;
    const buf = await f.arrayBuffer();
    const doc = await PDFDocument.load(buf);
    setBytes(buf);
    setFileName(f.name);
    setPages(doc.getPageCount());
    setTitle(doc.getTitle() || "");
    setAuthor(doc.getAuthor() || "");
    setSubject(doc.getSubject() || "");
    setKeywords(doc.getKeywords() || "");
    setCreator(doc.getCreator() || "");
    setProducer(doc.getProducer() || "");
  };

  const clearAll = () => {
    setTitle("");
    setAuthor("");
    setSubject("");
    setKeywords("");
    setCreator("");
    setProducer("");
  };

  const save = async () => {
    if (!bytes) return;
    const doc = await PDFDocument.load(bytes);
    doc.setTitle(title);
    doc.setAuthor(author);
    doc.setSubject(subject);
    doc.setKeywords(keywords.split(",").map((k) => k.trim()).filter(Boolean));
    doc.setCreator(creator);
    doc.setProducer(producer);
    const out = await doc.save();
    const blob = new Blob([out as BlobPart], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `meta-${fileName}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div onClick={() => inputRef.current?.click()} className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50">
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{fileName ? `${fileName} (${pages} pages)` : "Upload a PDF to view, edit, or strip metadata"}</p>
        <input ref={inputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {bytes && (
        <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Title", title, setTitle],
              ["Author", author, setAuthor],
              ["Subject", subject, setSubject],
              ["Keywords (comma separated)", keywords, setKeywords],
              ["Creator App", creator, setCreator],
              ["Producer", producer, setProducer],
            ].map(([label, val, setter]) => (
              <label key={label as string} className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
                {label as string}
                <input
                  value={val as string}
                  onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"
                />
              </label>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <button onClick={clearAll} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              Strip All Fields
            </button>
            <button onClick={save} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              <Download className="h-3.5 w-3.5" /> Save Updated PDF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
