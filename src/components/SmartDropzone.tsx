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
      className={`cursor-pointer rounded-2xl border border-dashed px-4 py-3 transition ${
        dragging
          ? "border-stone-900 bg-stone-200/70 dark:border-zinc-100 dark:bg-white/[0.08]"
          : "border-stone-300 bg-[#fafaf8] hover:border-stone-500 dark:border-white/[0.12] dark:bg-[#18181b] dark:hover:border-white/[0.28]"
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
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-stone-300/80 bg-stone-100 text-stone-700 dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-zinc-300">
            <Upload className="h-3.5 w-3.5" />
          </span>
          <p className="truncate text-sm text-stone-700 dark:text-zinc-200">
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
            className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:text-stone-950 dark:border-white/[0.1] dark:bg-[#111113] dark:text-zinc-300 dark:hover:text-zinc-50"
          >
            <X className="h-3.5 w-3.5" /> Clear
          </button>
        ) : (
          <span className="shrink-0 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 dark:border-white/[0.1] dark:bg-[#111113] dark:text-zinc-300">
            Browse
          </span>
        )}
      </div>

      {matches.length > 0 && (
        <div
          className="mt-2.5 flex flex-wrap gap-1.5 border-t border-stone-200 pt-2.5 dark:border-white/[0.08]"
          onClick={(e) => e.stopPropagation()}
        >
          {matches.slice(0, 10).map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-800 no-underline transition hover:border-stone-500 dark:border-white/[0.1] dark:bg-[#111113] dark:text-zinc-200 dark:hover:border-white/[0.28]"
            >
              {tool.name}
              <ArrowUpRight className="h-3 w-3 text-stone-400 dark:text-zinc-500" />
            </Link>
          ))}
          {matches.length > 10 && (
            <span className="self-center px-1 text-xs text-stone-500 dark:text-zinc-400">
              +{matches.length - 10} more
            </span>
          )}
        </div>
      )}
    </div>
  );
}
