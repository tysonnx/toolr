"use client";
import { useRef, useState } from "react";
import JSZip from "jszip";
import { Upload, Download, Archive } from "lucide-react";

export default function ZipTool() {
  const [files, setFiles] = useState<File[]>([]);
  const [extracted, setExtracted] = useState<{ name: string; size: number; url: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const createRef = useRef<HTMLInputElement>(null);
  const extractRef = useRef<HTMLInputElement>(null);

  const createZip = async () => {
    if (files.length === 0) return;
    setBusy(true);
    try {
      const zip = new JSZip();
      for (const f of files) zip.file(f.name, await f.arrayBuffer());
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "toolr-archive.zip";
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  const openZip = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    try {
      extracted.forEach((e) => URL.revokeObjectURL(e.url));
      const zip = await JSZip.loadAsync(await f.arrayBuffer());
      const list: { name: string; size: number; url: string }[] = [];
      const entries = Object.values(zip.files).filter((entry) => !entry.dir);
      for (const entry of entries) {
        const blob = await entry.async("blob");
        list.push({ name: entry.name, size: blob.size, url: URL.createObjectURL(blob) });
      }
      setExtracted(list);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100"><Archive className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> Create ZIP</p>
        <div onClick={() => createRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-6 text-center hover:border-emerald-500/50">
          <Upload className="mx-auto mb-1.5 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs text-zinc-700 dark:text-zinc-300">{files.length ? `${files.length} file(s) ready` : "Select multiple files to zip"}</p>
          <input ref={createRef} type="file" multiple className="hidden" onChange={(e) => setFiles(Array.from(e.target.files || []))} />
        </div>
        {files.length > 0 && (
          <button onClick={createZip} disabled={busy} className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950">
            <Download className="h-3.5 w-3.5" /> Download toolr-archive.zip
          </button>
        )}
      </div>

      <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100"><Archive className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> Extract ZIP</p>
        <div onClick={() => extractRef.current?.click()} className="cursor-pointer rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 p-6 text-center hover:border-emerald-500/50">
          <Upload className="mx-auto mb-1.5 h-5 w-5 text-emerald-600 dark:text-emerald-400" />
          <p className="text-xs text-zinc-700 dark:text-zinc-300">Select a .zip archive to browse & extract</p>
          <input ref={extractRef} type="file" accept=".zip,application/zip" className="hidden" onChange={(e) => openZip(e.target.files?.[0])} />
        </div>
        {extracted.length > 0 && (
          <div className="max-h-56 space-y-1.5 overflow-y-auto">
            {extracted.map((item) => (
              <a key={item.name} href={item.url} download={item.name.split("/").pop()} className="flex items-center justify-between rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs hover:border-emerald-500/50">
                <span className="truncate text-zinc-800 dark:text-zinc-200">{item.name}</span>
                <span className="ml-2 shrink-0 font-mono text-emerald-600 dark:text-emerald-400">{(item.size / 1024).toFixed(1)} KB</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
