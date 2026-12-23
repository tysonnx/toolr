"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Upload, X } from "lucide-react";
import { TOOLS, type ToolItem } from "@/config/tools";

export default function SmartDropzone() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [matches, setMatches] = useState<ToolItem[]>([]);
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const inspectFile = (file: File) => {
    setFileName(file.name);
    const ext = "." + (file.name.split(".").pop()?.toLowerCase() ?? "");
    setMatches(TOOLS.filter((t) => t.accepts?.includes(ext)));
  };

  const reset = () => {
    setFileName(null);
    setMatches([]);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        const f = e.dataTransfer.files[0];
        if (f) inspectFile(f);
      }}
      className={`cursor-pointer rounded-xl border border-dashed px-4 py-2.5 transition ${
        dragging
          ? "border-emerald-500 bg-emerald-50/70 dark:border-emerald-500/70 dark:bg-emerald-500/10"
          : "border-zinc-300/90 bg-white hover:border-emerald-400/70 dark:border-white/[0.12] dark:bg-[#131317] dark:hover:border-emerald-500/45"
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && inspectFile(e.target.files[0])}
      />
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
            <Upload className="h-3.5 w-3.5" />
          </span>
          <p className="truncate text-sm text-zinc-700 dark:text-zinc-200">
            {fileName
              ? `${fileName} — ${matches.length} compatible tool${matches.length === 1 ? "" : "s"}`
              : "Drop a file to find matching tools"}
          </p>
        </div>
        {fileName ? (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              reset();
            }}
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:text-zinc-400 dark:hover:text-zinc-100"
          >
            <X className="h-3.5 w-3.5" /> Clear
          </button>
        ) : (
          <span className="shrink-0 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:text-zinc-300">
            Browse
          </span>
        )}
      </div>

      {matches.length > 0 && (
        <div
          className="mt-2.5 flex flex-wrap gap-1.5 border-t border-zinc-200 pt-2.5 dark:border-white/[0.08]"
          onClick={(e) => e.stopPropagation()}
        >
          {matches.slice(0, 10).map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-800 no-underline transition hover:border-emerald-400 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:text-zinc-200 dark:hover:border-emerald-500/50"
            >
              {tool.name}
              <ArrowUpRight className="h-3 w-3 text-zinc-400" />
            </Link>
          ))}
          {matches.length > 10 && (
            <span className="self-center px-1 text-xs text-zinc-500">
              +{matches.length - 10} more
            </span>
          )}
        </div>
      )}
    </div>
  );
}
