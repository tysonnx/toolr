"use client";

import { useMemo, useRef, useState } from "react";
import JSZip from "jszip";
import { Download, Upload } from "lucide-react";

function splitExt(name: string): { base: string; ext: string } {
  const dot = name.lastIndexOf(".");
  if (dot <= 0) return { base: name, ext: "" };
  return { base: name.slice(0, dot), ext: name.slice(dot) };
}

export default function BatchRenameZip() {
  const [files, setFiles] = useState<File[]>([]);
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [useSequence, setUseSequence] = useState(false);
  const [startNum, setStartNum] = useState(1);
  const [padLen, setPadLen] = useState(2);
  const [busy, setBusy] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const renamed = useMemo(() => {
    const used = new Map<string, number>();
    return files.map((file, idx) => {
      const { base, ext } = splitExt(file.name);
      let nextBase = base;
      if (findText) {
        nextBase = nextBase.split(findText).join(replaceText);
      }
      if (useSequence) {
        const num = String(startNum + idx).padStart(padLen, "0");
        nextBase = `${prefix}${num}${suffix}`;
      } else {
        nextBase = `${prefix}${nextBase}${suffix}`;
      }
      nextBase = nextBase.replace(/[\\/:*?"<>|]/g, "-").trim() || "file";
      let finalName = `${nextBase}${ext}`;
      const count = used.get(finalName) ?? 0;
      used.set(finalName, count + 1);
      if (count > 0) finalName = `${nextBase}-${count + 1}${ext}`;
      return { file, original: file.name, next: finalName };
    });
  }, [files, findText, replaceText, prefix, suffix, useSequence, startNum, padLen]);

  const exportZip = async () => {
    if (renamed.length === 0) return;
    setBusy(true);
    try {
      const zip = new JSZip();
      for (const item of renamed) {
        zip.file(item.next, item.file);
      }
      const blob = await zip.generateAsync({ type: "blob" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "renamed-files.zip";
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-5">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-stone-300 bg-stone-100/70 p-6 text-center transition hover:border-stone-500 dark:border-white/[0.14] dark:bg-[#18181b] dark:hover:border-white/[0.3]"
      >
        <Upload className="mx-auto mb-2 h-5 w-5 text-stone-500 dark:text-zinc-400" />
        <p className="text-sm font-medium text-stone-800 dark:text-zinc-200">
          {files.length > 0 ? `${files.length} file${files.length === 1 ? "" : "s"} queued — click to replace` : "Select multiple files to batch rename"}
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
          Exports a non-destructive renamed-files.zip archive. Originals stay untouched.
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => setFiles(e.target.files ? Array.from(e.target.files) : [])}
        />
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 sm:grid-cols-2 dark:border-white/[0.08] dark:bg-[#18181b]">
        <label className="space-y-1 text-xs">
          <span className="text-stone-600 dark:text-zinc-400">Prefix</span>
          <input
            value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            placeholder="project-"
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-500 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-stone-600 dark:text-zinc-400">Suffix</span>
          <input
            value={suffix}
            onChange={(e) => setSuffix(e.target.value)}
            placeholder="-final"
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-500 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-stone-600 dark:text-zinc-400">Find</span>
          <input
            value={findText}
            onChange={(e) => setFindText(e.target.value)}
            disabled={useSequence}
            placeholder="IMG_"
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-500 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-stone-600 dark:text-zinc-400">Replace</span>
          <input
            value={replaceText}
            onChange={(e) => setReplaceText(e.target.value)}
            disabled={useSequence}
            placeholder="photo-"
            className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-stone-500 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
          />
        </label>

        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-stone-700 dark:text-zinc-300">
            <input
              type="checkbox"
              checked={useSequence}
              onChange={(e) => setUseSequence(e.target.checked)}
              className="accent-stone-900 dark:accent-zinc-100"
            />
            Sequential numbering
          </label>
          {useSequence && (
            <>
              <label className="inline-flex items-center gap-1.5 text-xs text-stone-600 dark:text-zinc-400">
                Start
                <input
                  type="number"
                  min={0}
                  value={startNum}
                  onChange={(e) => setStartNum(Number(e.target.value) || 0)}
                  className="w-16 rounded-lg border border-stone-200 bg-white px-2 py-1 font-mono text-xs text-stone-900 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
                />
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs text-stone-600 dark:text-zinc-400">
                Digits
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={padLen}
                  onChange={(e) => setPadLen(Math.max(1, Math.min(6, Number(e.target.value) || 2)))}
                  className="w-14 rounded-lg border border-stone-200 bg-white px-2 py-1 font-mono text-xs text-stone-900 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100"
                />
              </label>
            </>
          )}
          <button
            type="button"
            disabled={renamed.length === 0 || busy}
            onClick={exportZip}
            className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-medium text-stone-50 disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-950"
          >
            <Download className="h-3.5 w-3.5" />
            {busy ? "Zipping..." : "Download ZIP"}
          </button>
        </div>
      </div>

      {renamed.length > 0 && (
        <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-[#fafaf8] dark:border-white/[0.08] dark:bg-[#18181b]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-stone-200 text-stone-500 dark:border-white/[0.08] dark:text-zinc-400">
              <tr>
                <th className="px-4 py-2.5 font-medium">Original</th>
                <th className="px-4 py-2.5 font-medium">Renamed</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70 dark:divide-white/[0.06]">
              {renamed.map((item, i) => (
                <tr key={`${i}-${item.original}`}>
                  <td className="px-4 py-2 font-mono text-stone-500 dark:text-zinc-400">
                    {item.original}
                  </td>
                  <td className="px-4 py-2 font-mono font-medium text-stone-900 dark:text-zinc-100">
                    {item.next}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
