"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown, Search, ShieldCheck, X } from "lucide-react";
import { TOOLS, type CategoryId } from "@/config/tools";
import { CATEGORY_LABELS } from "@/lib/categoryMeta";
import InlineWheelShowcase from "@/components/InlineWheelShowcase";
import ToolHighlights from "@/components/ToolHighlights";

type AvailabilityFilter = "all" | "browser" | "desktop";

const DIRECTORY_ORDER: CategoryId[] = [
  "pdf",
  "image",
  "video",
  "audio",
  "text",
  "everyday",
  "money",
  "resume",
  "dev",
];

const FAQ_ITEMS = [
  {
    q: "Is Toolr really free?",
    a: "Yes. All browser tools run with zero accounts, zero paywalls, and no usage caps.",
  },
  {
    q: "Do my files get uploaded?",
    a: "No. Processing runs locally using Canvas, Web Crypto, Web Audio, pdf-lib, pdfjs-dist, tesseract.js, and FFmpeg WASM. Optional Zaira BYOK API keys stay strictly inside localStorage.",
  },
  {
    q: "What works on mobile vs desktop?",
    a: "Everything tagged All Platforms works on Web, iOS, Android, and desktop browsers. OS-level actions such as window snapping, system cache cleanup, battery diagnostics, and uninstalling apps are tagged Desktop Only for the Tauri wrapper.",
  },
  {
    q: "How do I open the dial?",
    a: "Press Shift + Z on desktop, hover the thin left-edge tab, tap Launch the Dial in the hero, or use the floating Wheel button on mobile.",
  },
  {
    q: "Are original files ever overwritten?",
    a: "No. Outputs are always saved as new files with a suffix such as -100kb.jpg, -safe.png, -25mb.mp4, or renamed-files.zip.",
  },
];

export default function HomePage() {
  const [availability, setAvailability] = useState<AvailabilityFilter>("all");
  const [query, setQuery] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const normalized = query.trim().toLowerCase();

  const visibleCategories = useMemo(() => {
    return DIRECTORY_ORDER.map((id) => ({
      id,
      label: CATEGORY_LABELS[id],
      items: TOOLS.filter((t) => {
        if (t.category !== id) return false;
        if (availability === "browser" && t.platform === "desktop") return false;
        if (availability === "desktop" && t.platform !== "desktop") return false;
        if (!normalized) return true;
        return (
          t.name.toLowerCase().includes(normalized) ||
          t.description.toLowerCase().includes(normalized) ||
          t.keywords.some((k) => k.toLowerCase().includes(normalized))
        );
      }),
    })).filter((c) => c.items.length > 0);
  }, [availability, normalized]);

  const totalMatches = useMemo(
    () => visibleCategories.reduce((sum, c) => sum + c.items.length, 0),
    [visibleCategories]
  );

  return (
    <div className="space-y-24 pb-16 pt-8 sm:space-y-28 sm:pt-14">
      <section className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3.5 py-1 text-xs font-medium text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
          <span className="accent-dot h-1.5 w-1.5 rounded-full" />
          Toolr · {TOOLS.length} free local utilities
        </span>

        <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#0F172A] sm:text-6xl dark:text-[#F3F5F8]">
          Every file task.
          <br />
          One smart dial.
        </h1>

        <p className="max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg dark:text-[#94A0B8]">
          Compress media, redact private screenshots, convert PDFs, or pull text from any image—right from your device. Summon the dial anytime with{" "}
          <kbd className="rounded-md border border-[#E2E8F0] bg-white px-1.5 py-0.5 font-mono text-xs text-[#0F172A] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#F3F5F8]">
            Shift + Z
          </kbd>
          .
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("toolr:open-wheel"))}
            className="accent-btn rounded-full px-6 py-3 text-sm font-medium shadow-sm transition"
          >
            Launch the Dial
          </button>
          <a
            href="#toolkit"
            className="rounded-full border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-medium text-[#0F172A] no-underline transition hover:border-[#4F46E5]/60 hover:text-[#4F46E5] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#F3F5F8] dark:hover:border-[#6366F1]/60 dark:hover:text-[#818CF8]"
          >
            Explore All {TOOLS.length} Tools
          </a>
        </div>

        <p className="pt-2 text-xs text-[#475569] dark:text-[#94A0B8]">
          Free forever · Zero signups · Windows, macOS, Linux, iOS, Android &amp; Web · 100% on-device
        </p>
      </section>

      <InlineWheelShowcase />

      <ToolHighlights />

      <section
        id="privacy"
        className="scroll-mt-24 rounded-3xl border border-indigo-200/80 bg-white px-6 py-12 text-center shadow-sm sm:px-12 dark:border-indigo-500/25 dark:bg-[#121620]"
      >
        <div className="mx-auto max-w-2xl space-y-3">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-indigo-200/80 bg-indigo-50/70 text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <h2 className="text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F3F5F8]">
            Nothing leaves your browser.
          </h2>
          <p className="text-sm leading-relaxed text-[#475569] sm:text-base dark:text-[#94A0B8]">
            Every conversion, redaction, and scan runs locally using your device&apos;s CPU. No uploads, no tracking, no paid tiers.
          </p>
        </div>
      </section>

      <section id="toolkit" className="scroll-mt-24 space-y-7">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-end dark:border-[#1F2633]">
          <div className="space-y-1">
            <h2 className="text-3xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F3F5F8]">
              Browse the complete toolkit.
            </h2>
            <p className="text-sm text-[#475569] dark:text-[#94A0B8]">
              {totalMatches} {totalMatches === 1 ? "tool" : "tools"}
              {normalized ? ` matching "${query.trim()}"` : ""}
            </p>
          </div>

          <div className="flex w-full flex-col gap-2.5 sm:flex-row sm:items-center md:w-auto">
            <div className="flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white p-1 dark:border-[#1F2633] dark:bg-[#121620]">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "browser", label: "Ready in Browser" },
                  { id: "desktop", label: "Desktop Only" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setAvailability(opt.id)}
                  className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition ${
                    availability === opt.id
                      ? "bg-[#4F46E5] text-white dark:bg-[#6366F1]"
                      : "text-[#475569] hover:text-[#0F172A] dark:text-[#94A0B8] dark:hover:text-[#F3F5F8]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#475569] dark:text-[#94A0B8]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search directory..."
                aria-label="Search directory"
                className="h-10 w-full rounded-full border border-[#E2E8F0] bg-white pl-10 pr-9 text-xs text-[#0F172A] outline-none focus:border-[#4F46E5] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#F3F5F8] dark:focus:border-[#6366F1]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#0F172A] dark:text-[#94A0B8] dark:hover:text-[#F3F5F8]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((c) => (
            <div
              key={c.id}
              className="space-y-3 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5 dark:border-[#1F2633]">
                <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                  {c.label}
                </h3>
                <span className="rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2 py-0.5 font-mono text-[0.72rem] text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
                  {c.items.length}
                </span>
              </div>
              <ul className="max-h-[26rem] space-y-0.5 overflow-y-auto pr-1">
                {c.items.map((tool) => (
                  <li key={tool.slug}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      title={tool.description}
                      className="flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-sm text-[#475569] no-underline transition hover:bg-indigo-500/[0.08] hover:text-[#0F172A] dark:text-[#94A0B8] dark:hover:bg-indigo-500/[0.14] dark:hover:text-[#F3F5F8]"
                    >
                      <span className="truncate">{tool.name}</span>
                      {tool.platform === "desktop" && (
                        <span className="shrink-0 rounded-full border border-[#E2E8F0] px-2 py-0.5 text-[0.68rem] font-medium text-[#475569] dark:border-[#1F2633] dark:text-[#94A0B8]">
                          Desktop Only
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {visibleCategories.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#CBD5E1] p-10 text-center text-sm text-[#475569] dark:border-[#2E3749] dark:text-[#94A0B8]">
            No tools match your current filter.
          </div>
        )}
      </section>

      <section id="faq" className="mx-auto max-w-2xl scroll-mt-24 space-y-5">
        <h2 className="text-center text-2xl font-semibold tracking-tight text-[#0F172A] sm:text-3xl dark:text-[#F3F5F8]">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white dark:divide-[#1F2633] dark:border-[#1F2633] dark:bg-[#121620]">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-[#0F172A] dark:text-[#F3F5F8]"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#4F46E5] transition dark:text-[#818CF8] ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 text-xs leading-relaxed text-[#475569] dark:text-[#94A0B8]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
