"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, LayoutGrid, Pin, Sparkles } from "lucide-react";
import { CATEGORIES, TOOLS, type CategoryId, type ToolItem } from "@/config/tools";
import {
  CATEGORY_ACCENTS,
  CATEGORY_LABELS,
  renderCategoryIcon,
} from "@/lib/categoryMeta";
import { renderToolIcon } from "@/lib/toolIcons";
import { useLocalTools } from "@/hooks/useLocalTools";
import SmartDropzone from "@/components/SmartDropzone";

const FEATURED_ALL_SLUGS = [
  "resume-builder",
  "background-remover",
  "file-compressor",
  "json-formatter",
];

const FEATURED_BY_CATEGORY: Record<CategoryId, string[]> = {
  resume: [
    "resume-builder",
    "ats-resume-scanner",
    "resume-pdf-compressor",
    "cover-letter-builder",
  ],
  image: [
    "image-converter",
    "image-compressor",
    "background-remover",
    "image-resizer",
  ],
  pdf: ["merge-pdf", "split-pdf", "compress-pdf", "image-to-pdf"],
  video: [
    "screen-recorder",
    "video-frame-capture",
    "media-inspector",
    "subtitle-shifter",
  ],
  audio: ["audio-cutter", "voice-recorder", "text-to-speech", "white-noise"],
  money: [
    "expense-splitter",
    "loan-emi",
    "compound-interest",
    "salary-to-hourly",
  ],
  text: ["word-counter", "diff-checker", "markdown-preview", "find-replace"],
  everyday: [
    "file-compressor",
    "qr-generator",
    "unit-converter",
    "age-calculator",
  ],
  dev: ["json-formatter", "crypto-toolkit", "regex-tester", "encoder-decoder"],
};

function ToolCard({
  tool,
  isPinned,
  onTogglePin,
  featured = false,
}: {
  tool: ToolItem;
  isPinned: boolean;
  onTogglePin: (slug: string) => void;
  featured?: boolean;
}) {
  const accent = CATEGORY_ACCENTS[tool.category];

  return (
    <div
      className={`group relative rounded-2xl border bg-white transition dark:bg-[#131317] ${
        featured
          ? `border-zinc-200 shadow-xs hover:shadow-md dark:border-white/[0.1] dark:hover:bg-[#17171c] ${accent.hoverBorder}`
          : `border-zinc-200/90 hover:bg-[#fcfcfd] dark:border-white/[0.08] dark:hover:bg-[#17171c] ${accent.hoverBorder}`
      } ${featured ? "p-4" : "p-3.5"}`}
    >
      <button
        type="button"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          onTogglePin(tool.slug);
        }}
        title={isPinned ? "Unpin tool" : "Pin tool"}
        aria-label={isPinned ? `Unpin ${tool.name}` : `Pin ${tool.name}`}
        className={`absolute right-2.5 top-2.5 rounded-lg p-1.5 transition ${
          isPinned
            ? "text-emerald-600 opacity-100 dark:text-emerald-400"
            : "text-zinc-400 opacity-60 hover:bg-zinc-100 hover:text-zinc-700 lg:opacity-0 lg:group-hover:opacity-100 dark:text-zinc-500 dark:hover:bg-white/[0.08] dark:hover:text-zinc-200"
        }`}
      >
        <Pin className="h-3.5 w-3.5" />
      </button>

      <Link
        href={`/tools/${tool.slug}`}
        className="flex h-full flex-col gap-3 pr-5 no-underline"
      >
        <div className="flex items-start gap-3">
          <span
            className={`mt-0.5 flex shrink-0 items-center justify-center rounded-xl border ${
              featured ? "h-11 w-11" : "h-10 w-10"
            } ${accent.badge}`}
          >
            {renderToolIcon(tool, featured ? "h-5 w-5" : "h-4.5 w-4.5")}
          </span>

          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <h3 className="text-base font-semibold leading-snug text-[#18181b] dark:text-[#f4f4f5]">
                {tool.name}
              </h3>
              {featured && (
                <span
                  className={`shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium ${accent.pill}`}
                >
                  Popular
                </span>
              )}
              {tool.status === "soon" && (
                <span className="shrink-0 rounded-full border border-zinc-200 bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-500 dark:border-white/[0.08] dark:bg-white/[0.06] dark:text-zinc-400">
                  Soon
                </span>
              )}
            </div>
            <p className="line-clamp-2 text-sm leading-relaxed text-[#52525b] dark:text-[#a1a1aa]">
              {tool.description}
            </p>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function HomePage() {
  const [active, setActive] = useState<CategoryId | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { pinned, recent, togglePin } = useLocalTools();

  useEffect(() => {
    const onSearch = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      setSearchQuery(typeof detail === "string" ? detail : "");
    };
    window.addEventListener("toolr:search", onSearch);
    return () => window.removeEventListener("toolr:search", onSearch);
  }, []);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: TOOLS.length };
    for (const c of CATEGORIES) map[c.id] = 0;
    for (const t of TOOLS) map[t.category] = (map[t.category] || 0) + 1;
    return map;
  }, []);

  const toolBySlug = useMemo(() => {
    const m = new Map<string, ToolItem>();
    for (const t of TOOLS) m.set(t.slug, t);
    return m;
  }, []);

  const pinnedTools = useMemo(
    () =>
      pinned
        .map((s) => toolBySlug.get(s))
        .filter((t): t is ToolItem => Boolean(t)),
    [pinned, toolBySlug]
  );

  const recentTools = useMemo(
    () =>
      recent
        .filter((s) => !pinned.includes(s))
        .map((s) => toolBySlug.get(s))
        .filter((t): t is ToolItem => Boolean(t)),
    [recent, pinned, toolBySlug]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visible = useMemo(() => {
    return TOOLS.filter((t) => {
      if (active !== "all" && t.category !== active) return false;
      if (!normalizedQuery) return true;
      return (
        t.name.toLowerCase().includes(normalizedQuery) ||
        t.description.toLowerCase().includes(normalizedQuery) ||
        t.category.includes(normalizedQuery) ||
        CATEGORY_LABELS[t.category].toLowerCase().includes(normalizedQuery) ||
        t.keywords.some((k) => k.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [active, normalizedQuery]);

  const featuredAll = useMemo(
    () =>
      FEATURED_ALL_SLUGS.map((s) => toolBySlug.get(s)).filter(
        (t): t is ToolItem => Boolean(t)
      ),
    [toolBySlug]
  );

  const activeFeatured = useMemo(() => {
    if (active === "all") return featuredAll;
    const slugs = FEATURED_BY_CATEGORY[active] ?? [];
    return slugs
      .map((s) => toolBySlug.get(s))
      .filter((t): t is ToolItem => Boolean(t));
  }, [active, featuredAll, toolBySlug]);

  const activeFeaturedSlugs = useMemo(
    () => new Set(activeFeatured.map((t) => t.slug)),
    [activeFeatured]
  );

  const remainingActiveTools = useMemo(
    () => visible.filter((t) => !activeFeaturedSlugs.has(t.slug)),
    [visible, activeFeaturedSlugs]
  );

  const showGrouped = active === "all" && !normalizedQuery;

  const resetFilters = () => {
    setActive("all");
    setSearchQuery("");
    window.dispatchEvent(new CustomEvent("toolr:search-reset"));
  };

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-7">
      <aside className="hidden lg:sticky lg:top-20 lg:flex lg:max-h-[calc(100vh-6rem)] lg:w-72 lg:shrink-0 lg:flex-col lg:overflow-y-auto lg:pr-1">
        <nav aria-label="Categories" className="space-y-1">
          <p className="px-2.5 pb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Categories
          </p>

          <button
            type="button"
            onClick={() => setActive("all")}
            className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
              active === "all"
                ? "bg-zinc-900 text-white dark:bg-white/[0.1] dark:text-zinc-100"
                : "text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"
            }`}
          >
            <span className="flex items-center gap-2.5 truncate">
              <LayoutGrid className="h-4 w-4 shrink-0" />
              <span>All</span>
            </span>
            <span
              className={`font-mono text-xs ${
                active === "all"
                  ? "text-zinc-300 dark:text-zinc-300"
                  : "text-zinc-500 dark:text-zinc-400"
              }`}
            >
              {counts.all}
            </span>
          </button>

          {CATEGORIES.map((c) => {
            const isActive = active === c.id;
            const accent = CATEGORY_ACCENTS[c.id];
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition ${
                  isActive
                    ? accent.activeNav
                    : "text-zinc-600 hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className={`shrink-0 ${isActive ? accent.text : "text-zinc-400 dark:text-zinc-500"}`}>
                    {renderCategoryIcon(c.id, "h-4.5 w-4.5")}
                  </span>
                  <span className="truncate">{c.label}</span>
                </span>
                <span
                  className={`shrink-0 font-mono text-xs ${
                    isActive
                      ? accent.text
                      : "text-zinc-500 dark:text-zinc-400"
                  }`}
                >
                  {counts[c.id]}
                </span>
              </button>
            );
          })}
        </nav>

        {pinnedTools.length > 0 && (
          <div className="mt-6 space-y-1 border-t border-zinc-200/80 pt-5 dark:border-white/[0.06]">
            <p className="flex items-center gap-1.5 px-2.5 pb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Pin className="h-3.5 w-3.5" /> Pinned
            </p>
            {pinnedTools.map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-zinc-600 no-underline transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"
              >
                <span className={CATEGORY_ACCENTS[t.category].text}>
                  {renderToolIcon(t, "h-4 w-4 shrink-0")}
                </span>
                <span className="truncate">{t.name}</span>
              </Link>
            ))}
          </div>
        )}

        {recentTools.length > 0 && (
          <div className="mt-5 space-y-1 border-t border-zinc-200/80 pt-5 dark:border-white/[0.06]">
            <p className="flex items-center gap-1.5 px-2.5 pb-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              <Clock className="h-3.5 w-3.5" /> Recent
            </p>
            {recentTools.map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-zinc-600 no-underline transition hover:bg-zinc-200/60 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.05] dark:hover:text-zinc-100"
              >
                <span className="text-zinc-400 dark:text-zinc-500">
                  {renderToolIcon(t, "h-4 w-4 shrink-0")}
                </span>
                <span className="truncate">{t.name}</span>
              </Link>
            ))}
          </div>
        )}
      </aside>

      <div className="min-w-0 flex-1 space-y-6">
        <SmartDropzone />

        <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1 lg:hidden">
          <button
            type="button"
            onClick={() => setActive("all")}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition ${
              active === "all"
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                : "border-zinc-200 bg-white text-zinc-600 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-400"
            }`}
          >
            All <span className="font-mono text-xs opacity-75">{counts.all}</span>
          </button>
          {CATEGORIES.map((c) => {
            const isActive = active === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setActive(c.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition ${
                  isActive
                    ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-950"
                    : "border-zinc-200 bg-white text-zinc-600 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-400"
                }`}
              >
                {c.label}
                <span className="font-mono text-xs opacity-75">{counts[c.id]}</span>
              </button>
            );
          })}
        </div>

        {(pinnedTools.length > 0 || recentTools.length > 0) && (
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto lg:hidden">
            <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-zinc-500">
              {pinnedTools.length > 0 ? (
                <>
                  <Pin className="h-3 w-3" /> Pinned
                </>
              ) : (
                <>
                  <Clock className="h-3 w-3" /> Recent
                </>
              )}
            </span>
            {(pinnedTools.length > 0 ? pinnedTools : recentTools).map((t) => (
              <Link
                key={t.slug}
                href={`/tools/${t.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 no-underline dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-300"
              >
                {renderToolIcon(t, "h-3 w-3")}
                {t.name}
              </Link>
            ))}
          </div>
        )}

        {showGrouped ? (
          <div className="space-y-9">
            <section className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-500" />
                <h2 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  Featured
                </h2>
              </div>
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                {featuredAll.map((tool) => (
                  <ToolCard
                    key={tool.slug}
                    tool={tool}
                    isPinned={pinned.includes(tool.slug)}
                    onTogglePin={togglePin}
                    featured
                  />
                ))}
              </div>
            </section>

            {CATEGORIES.map((c) => {
              const items = TOOLS.filter((t) => t.category === c.id);
              const accent = CATEGORY_ACCENTS[c.id];
              const featuredSet = new Set(FEATURED_BY_CATEGORY[c.id] ?? []);
              const featuredItems = items.filter((t) => featuredSet.has(t.slug));
              const restItems = items.filter((t) => !featuredSet.has(t.slug));

              return (
                <section key={c.id} className="space-y-3.5">
                  <div className="flex items-center justify-between border-b border-zinc-200/80 pb-2.5 dark:border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-lg border ${accent.badge}`}
                      >
                        {renderCategoryIcon(c.id, "h-3.5 w-3.5")}
                      </span>
                      <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                        {c.label}
                      </h2>
                      <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 font-mono text-xs text-zinc-600 dark:bg-white/[0.06] dark:text-zinc-400">
                        {items.length}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActive(c.id)}
                      className="inline-flex items-center gap-1 text-sm font-medium text-zinc-500 transition hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      View all <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                    {featuredItems.map((tool) => (
                      <ToolCard
                        key={tool.slug}
                        tool={tool}
                        isPinned={pinned.includes(tool.slug)}
                        onTogglePin={togglePin}
                        featured
                      />
                    ))}
                    {restItems.map((tool) => (
                      <ToolCard
                        key={tool.slug}
                        tool={tool}
                        isPinned={pinned.includes(tool.slug)}
                        onTogglePin={togglePin}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-200/80 pb-3 dark:border-white/[0.06]">
              <div className="flex items-center gap-2.5">
                {active !== "all" && (
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border ${CATEGORY_ACCENTS[active].badge}`}
                  >
                    {renderCategoryIcon(active, "h-4 w-4")}
                  </span>
                )}
                <div>
                  <h1 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {normalizedQuery
                      ? `Search results`
                      : active === "all"
                        ? "All tools"
                        : CATEGORY_LABELS[active]}
                  </h1>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {visible.length} {visible.length === 1 ? "tool" : "tools"}
                    {active !== "all" ? ` in ${CATEGORY_LABELS[active]}` : ""}
                    {normalizedQuery ? ` for "${searchQuery.trim()}"` : ""}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-400 dark:hover:border-white/[0.16] dark:hover:text-zinc-100"
              >
                Reset
              </button>
            </div>

            {!normalizedQuery && active !== "all" && activeFeatured.length > 0 && (
              <div className="space-y-2.5">
                <p className="flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
                  Featured in {CATEGORY_LABELS[active]}
                </p>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                  {activeFeatured.map((tool) => (
                    <ToolCard
                      key={tool.slug}
                      tool={tool}
                      isPinned={pinned.includes(tool.slug)}
                      onTogglePin={togglePin}
                      featured
                    />
                  ))}
                </div>
              </div>
            )}

            {visible.length > 0 ? (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-3">
                {(!normalizedQuery && active !== "all" ? remainingActiveTools : visible).map(
                  (tool) => (
                    <ToolCard
                      key={tool.slug}
                      tool={tool}
                      isPinned={pinned.includes(tool.slug)}
                      onTogglePin={togglePin}
                    />
                  )
                )}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-zinc-300 p-12 text-center dark:border-white/[0.12]">
                <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                  No matching tools
                </p>
                <p className="mt-1 text-xs text-zinc-500">
                  Try another search or press Ctrl+J.
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
