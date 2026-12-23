"use client";

import { useRef, useState } from "react";
import { Check, Copy, Upload } from "lucide-react";

interface HashedFile {
  id: string;
  name: string;
  size: number;
  hash: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

async function sha256Hex(file: File): Promise<string> {
  const buf = await file.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export default function DuplicateFinder() {
  const [files, setFiles] = useState<HashedFile[]>([]);
  const [keepMap, setKeepMap] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const inspect = async (list: FileList | null) => {
    if (!list || list.length === 0) return;
    setBusy(true);
    try {
      const results: HashedFile[] = [];
      for (const file of Array.from(list)) {
        const hash = await sha256Hex(file);
        results.push({
          id: `${file.name}-${file.size}-${hash.slice(0, 8)}-${results.length}`,
          name: file.name,
          size: file.size,
          hash,
        });
      }
      setFiles(results);
      const nextKeep: Record<string, string> = {};
      for (const f of results) {
        if (!nextKeep[f.hash]) nextKeep[f.hash] = f.id;
      }
      setKeepMap(nextKeep);
    } finally {
      setBusy(false);
    }
  };

  const groups = Array.from(
    files.reduce((map, f) => {
      const arr = map.get(f.hash) ?? [];
      arr.push(f);
      map.set(f.hash, arr);
      return map;
    }, new Map<string, HashedFile[]>())
  ).filter(([, arr]) => arr.length > 1);

  const reclaimableBytes = groups.reduce((total, [hash, arr]) => {
    const keepId = keepMap[hash] ?? arr[0].id;
    return total + arr.filter((f) => f.id !== keepId).reduce((s, f) => s + f.size, 0);
  }, 0);

  const copyCleanupList = async () => {
    const lines = groups.flatMap(([hash, arr]) => {
      const keepId = keepMap[hash] ?? arr[0].id;
      return arr.filter((f) => f.id !== keepId).map((f) => f.name);
    });
    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-stone-300 bg-stone-100/70 p-6 text-center transition hover:border-stone-500 dark:border-white/[0.14] dark:bg-[#18181b] dark:hover:border-white/[0.3]"
      >
        <Upload className="mx-auto mb-2 h-5 w-5 text-stone-500 dark:text-zinc-400" />
        <p className="text-sm font-medium text-stone-800 dark:text-zinc-200">
          {busy ? "Computing SHA-256 hashes..." : "Select multiple files to scan for exact duplicates"}
        </p>
        <p className="mt-1 text-xs text-stone-500 dark:text-zinc-400">
          Hashed locally via Web Crypto API. Browsers cannot delete local files directly; copy the removal list when done.
        </p>
        <input
          ref={inputRef}
          type="file"
          multiple
          className="hidden"
          onChange={(e) => inspect(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
          <div className="space-y-0.5 text-sm">
            <p className="font-semibold text-stone-900 dark:text-zinc-100">
              {groups.length} duplicate group{groups.length === 1 ? "" : "s"} across {files.length} files
            </p>
            <p className="text-xs text-stone-500 dark:text-zinc-400">
              Reclaimable space: {formatBytes(reclaimableBytes)}
            </p>
          </div>
          {groups.length > 0 && (
            <button
              type="button"
              onClick={copyCleanupList}
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3.5 py-2 text-xs font-medium text-stone-50 dark:bg-zinc-100 dark:text-zinc-950"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              Copy Duplicate Filenames
            </button>
          )}
        </div>
      )}

      {groups.length > 0 && (
        <div className="space-y-3">
          {groups.map(([hash, arr]) => {
            const keepId = keepMap[hash] ?? arr[0].id;
            return (
              <div
                key={hash}
                className="space-y-2 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]"
              >
                <p className="truncate font-mono text-xs text-stone-500 dark:text-zinc-400">
                  SHA-256: {hash.slice(0, 24)}... · {formatBytes(arr[0].size)} each
                </p>
                <div className="space-y-1.5">
                  {arr.map((f) => {
                    const isKept = f.id === keepId;
                    return (
                      <label
                        key={f.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2 text-xs transition ${
                          isKept
                            ? "border-stone-900 bg-stone-100 dark:border-zinc-200 dark:bg-white/[0.07]"
                            : "border-stone-200 bg-white dark:border-white/[0.06] dark:bg-[#111113]"
                        }`}
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <input
                            type="radio"
                            name={`keep-${hash}`}
                            checked={isKept}
                            onChange={() => setKeepMap((prev) => ({ ...prev, [hash]: f.id }))}
                            className="accent-stone-900 dark:accent-zinc-100"
                          />
                          <span className="truncate font-medium text-stone-800 dark:text-zinc-200">
                            {f.name}
                          </span>
                        </span>
                        <span className="shrink-0 font-mono text-xs text-stone-500 dark:text-zinc-400">
                          {isKept ? "Keep" : "Duplicate"}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
