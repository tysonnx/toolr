"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { TOOLS } from "@/config/tools";
import { CATEGORY_ACCENTS, CATEGORY_LABELS } from "@/lib/categoryMeta";
import { renderToolIcon } from "@/lib/toolIcons";

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();
  const pathname = usePathname();
  const modalInputRef = useRef<HTMLInputElement>(null);
  const isHome = pathname === "/";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onReset = () => setQuery("");

    window.addEventListener("keydown", onKey);
    window.addEventListener("toolr:search-reset", onReset);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("toolr:search-reset", onReset);
    };
  }, []);

  useEffect(() => {
    if (open) {
      requestAnimationFrame(() => modalInputRef.current?.focus());
    }
  }, [open]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setActiveIndex(0);
    if (isHome) {
      window.dispatchEvent(new CustomEvent("toolr:search", { detail: value }));
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.category.includes(q) ||
        CATEGORY_LABELS[t.category].toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [query]);

  const shown = filtered.slice(0, 60);

  const navigateTo = (slug: string) => {
    router.push(`/tools/${slug}`);
    setOpen(false);
    setQuery("");
    window.dispatchEvent(new CustomEvent("toolr:search", { detail: "" }));
  };

  return (
    <>
      <div className="relative flex w-full max-w-xl items-center">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 shrink-0 text-zinc-400 sm:left-3.5 dark:text-zinc-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            handleQueryChange(val);
            if (!isHome && val.length > 0 && !open) {
              setOpen(true);
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !open && shown.length > 0 && query.trim()) {
              e.preventDefault();
              if (!isHome) {
                navigateTo(shown[0].slug);
              } else {
                setOpen(true);
              }
            }
          }}
          placeholder="Search tools..."
          aria-label="Search tools"
          className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-9 pr-9 text-sm text-zinc-900 placeholder-zinc-400 outline-none transition hover:border-zinc-300 focus:border-emerald-500 focus:bg-white sm:pl-10 sm:pr-28 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-100 dark:placeholder-zinc-500 dark:hover:border-white/[0.16] dark:focus:border-emerald-500/60"
        />
        <div className="absolute right-2.5 flex items-center gap-1.5">
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label="Clear search"
              className="rounded p-1 text-zinc-400 transition hover:bg-zinc-200/70 hover:text-zinc-700 dark:hover:bg-white/[0.08] dark:hover:text-zinc-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setOpen(true)}
            title="Open command palette"
            className="hidden shrink-0 rounded-md border border-zinc-200 bg-white px-2 py-0.5 font-mono text-xs text-zinc-500 transition hover:border-zinc-300 hover:text-zinc-800 sm:inline-block dark:border-white/[0.1] dark:bg-[#0b0b0e] dark:text-zinc-400 dark:hover:border-white/[0.2] dark:hover:text-zinc-200"
          >
            Ctrl K
          </button>
        </div>
      </div>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/40 px-3 pt-4 backdrop-blur-xs sm:px-4 sm:pt-20 dark:bg-black/70"
          onClick={() => setOpen(false)}
        >
          <div
            role="dialog"
            aria-label="Command palette"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-white/[0.1] dark:bg-[#131317]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-white/[0.08]">
              <Search className="h-4 w-4 shrink-0 text-zinc-400" />
              <input
                ref={modalInputRef}
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.min(i + 1, Math.max(shown.length - 1, 0)));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActiveIndex((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter" && shown[activeIndex]) {
                    e.preventDefault();
                    navigateTo(shown[activeIndex].slug);
                  }
                }}
                placeholder="Search by name, category, or file format..."
                className="w-full bg-transparent text-sm text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
              />
              <kbd className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-xs text-zinc-500 dark:border-white/[0.1] dark:bg-[#0b0b0e] dark:text-zinc-400">
                ESC
              </kbd>
            </div>
            <ul className="max-h-[75dvh] overflow-y-auto p-1.5 sm:max-h-96">
              {shown.map((tool, idx) => {
                const accent = CATEGORY_ACCENTS[tool.category];
                const isSelected = idx === activeIndex;
                return (
                  <li key={tool.slug}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => navigateTo(tool.slug)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isSelected
                          ? "bg-zinc-100 dark:bg-white/[0.06]"
                          : "hover:bg-zinc-100 dark:hover:bg-white/[0.05]"
                      }`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${accent.badge}`}
                      >
                        {renderToolIcon(tool, "h-4 w-4")}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-base font-medium text-zinc-900 dark:text-zinc-100">
                            {tool.name}
                          </p>
                          <span className="hidden shrink-0 text-xs text-zinc-500 sm:inline dark:text-zinc-400">
                            {CATEGORY_LABELS[tool.category]}
                          </span>
                          {tool.status === "soon" && (
                            <span className="shrink-0 rounded bg-zinc-100 px-1.5 py-0.5 text-xs text-zinc-500 dark:bg-white/[0.08] dark:text-zinc-400">
                              Soon
                            </span>
                          )}
                        </div>
                        <p className="truncate text-sm text-zinc-500 dark:text-zinc-400">
                          {tool.description}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 dark:text-zinc-500" />
                    </button>
                  </li>
                );
              })}
              {filtered.length === 0 && (
                <li className="px-3 py-10 text-center text-sm text-zinc-500">
                  No match for &ldquo;{query}&rdquo;
                </li>
              )}
              {filtered.length > 60 && (
                <li className="px-3 py-2 text-center text-xs text-zinc-500">
                  Showing 60 of {filtered.length} results. Refine your search.
                </li>
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
