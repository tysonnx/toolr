"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy, RotateCcw, Shield, Trash2 } from "lucide-react";

const SWATCHES = [
  { hex: "#4F46E5", ratio: "6.2:1 AA" },
  { hex: "#6366F1", ratio: "4.6:1 AA" },
  { hex: "#0F172A", ratio: "17.8:1 AAA" },
  { hex: "#F8F9FC", ratio: "18.6:1 AAA" },
];

export default function ToolHighlights() {
  const [masked, setMasked] = useState(true);
  const [copiedClip, setCopiedClip] = useState<string | null>(null);
  const [keepIdx, setKeepIdx] = useState(0);
  const [targetKb, setTargetKb] = useState(100);
  const [snapZone, setSnapZone] = useState<"left" | "right" | "third" | "center">("left");
  const [selectedSwatch, setSelectedSwatch] = useState(0);
  const [swatchCopied, setSwatchCopied] = useState(false);
  const [cleaned, setCleaned] = useState(false);
  const [toggles, setToggles] = useState({
    awake: true,
    icons: false,
    present: false,
    dark: true,
  });

  const handleCopy = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
    } catch {
    }
    setCopiedClip(key);
    window.setTimeout(() => setCopiedClip((k) => (k === key ? null : k)), 1200);
  };

  return (
    <section id="highlights" className="scroll-mt-24 space-y-8">
      <div className="space-y-2 text-center">
        <h2 className="text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F3F5F8]">
          Built for the tasks you do every day.
        </h2>
        <p className="text-sm text-[#475569] sm:text-base dark:text-[#94A0B8]">
          Try the live previews below or open any utility directly.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href="/tools/share-safely"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0F172A] no-underline hover:text-[#4F46E5] dark:text-[#F3F5F8] dark:hover:text-[#818CF8]"
              >
                Share Safely <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A0B8]">
                Automatically hide emails, phone numbers, and card details on screenshots before sending.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-0.5 text-[0.72rem] font-medium text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
              All Platforms
            </span>
          </div>
          <div className="space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8F9FC] p-3.5 font-mono text-xs dark:border-[#1F2633] dark:bg-[#0B0D12]">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#475569] dark:text-[#94A0B8]">Email</span>
              <span className={masked ? "select-none blur-[5px]" : ""}>alex@studio.dev</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[#475569] dark:text-[#94A0B8]">Phone</span>
              <span className={masked ? "select-none blur-[5px]" : ""}>+1 (555) 239-8841</span>
            </div>
            <div className="flex items-center justify-between gap-2 pt-0.5">
              <span className="text-[#475569] dark:text-[#94A0B8]">Card</span>
              <span className={masked ? "select-none blur-[5px]" : ""}>4532 •••• •••• 9912</span>
            </div>
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setMasked((v) => !v)}
                className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1 font-sans text-xs font-medium text-[#0F172A] transition hover:border-[#4F46E5]/50 dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#F3F5F8]"
              >
                {masked ? "Reveal sample" : "Mask again"}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href="/tools/clipboard-history"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0F172A] no-underline hover:text-[#4F46E5] dark:text-[#F3F5F8] dark:hover:text-[#818CF8]"
              >
                Clipboard Vault <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A0B8]">
                Search, pin, and re-copy text or links stored safely on your device.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-0.5 text-[0.72rem] font-medium text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
              All Platforms
            </span>
          </div>
          <div className="space-y-1.5">
            {[
              { id: "c1", text: "npm run build" },
              { id: "c2", text: "https://github.com/tysonnx/toolr" },
            ].map((clip) => (
              <button
                key={clip.id}
                type="button"
                onClick={() => void handleCopy(clip.id, clip.text)}
                className="flex w-full items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8F9FC] px-3 py-2 text-left font-mono text-xs text-[#0F172A] transition hover:border-[#4F46E5]/50 dark:border-[#1F2633] dark:bg-[#0B0D12] dark:text-[#F3F5F8] dark:hover:border-[#6366F1]/50"
              >
                <span className="truncate">{clip.text}</span>
                <span className="ml-2 inline-flex shrink-0 items-center gap-1 text-[#4F46E5] dark:text-[#818CF8]">
                  {copiedClip === clip.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Copied
                    </>
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href="/tools/duplicate-finder"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0F172A] no-underline hover:text-[#4F46E5] dark:text-[#F3F5F8] dark:hover:text-[#818CF8]"
              >
                Duplicate Scanner <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A0B8]">
                Compare local files with SHA-256 hashing to group identical copies and free up space.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-0.5 text-[0.72rem] font-medium text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
              All Platforms
            </span>
          </div>
          <div className="space-y-1.5">
            {["invoice-final.pdf", "invoice-final (1).pdf"].map((name, i) => (
              <button
                key={name}
                type="button"
                onClick={() => setKeepIdx(i)}
                className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-xs transition ${
                  keepIdx === i
                    ? "border-[#4F46E5] bg-indigo-500/[0.08] text-[#0F172A] dark:border-[#6366F1] dark:bg-indigo-500/[0.14] dark:text-[#F3F5F8]"
                    : "border-[#E2E8F0] bg-[#F8F9FC] text-[#475569] dark:border-[#1F2633] dark:bg-[#0B0D12] dark:text-[#94A0B8]"
                }`}
              >
                <span className="font-mono">{name}</span>
                <span>{keepIdx === i ? "Keep" : "Duplicate · 4.2 MB"}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href="/tools/image-fit-100kb"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0F172A] no-underline hover:text-[#4F46E5] dark:text-[#F3F5F8] dark:hover:text-[#818CF8]"
              >
                Fit Under 100 KB <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A0B8]">
                Shrink oversized photos to strict portal limits without losing readability.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-0.5 text-[0.72rem] font-medium text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
              All Platforms
            </span>
          </div>
          <div className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8F9FC] p-3.5 dark:border-[#1F2633] dark:bg-[#0B0D12]">
            <div className="flex items-center gap-1.5">
              {[50, 100, 200].map((kb) => (
                <button
                  key={kb}
                  type="button"
                  onClick={() => setTargetKb(kb)}
                  className={`rounded-full border px-2.5 py-1 text-xs font-medium transition ${
                    targetKb === kb
                      ? "border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]"
                      : "border-[#E2E8F0] bg-white text-[#475569] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#94A0B8]"
                  }`}
                >
                  {kb} KB
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between font-mono text-xs text-[#475569] dark:text-[#94A0B8]">
              <span>photo.png (2.4 MB)</span>
              <span className="text-[#4F46E5] dark:text-[#818CF8]">
                → {Math.max(18, targetKb - 4)} KB
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1F2633]">
              <div
                className="h-full rounded-full bg-[#4F46E5] transition-all dark:bg-[#6366F1]"
                style={{ width: `${Math.min(100, (targetKb / 200) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href="/tools/image-color-picker"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0F172A] no-underline hover:text-[#4F46E5] dark:text-[#F3F5F8] dark:hover:text-[#818CF8]"
              >
                Color &amp; Contrast Picker <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A0B8]">
                Grab exact HEX/RGB values and inspect contrast ratios from any image.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2.5 py-0.5 text-[0.72rem] font-medium text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
              All Platforms
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8F9FC] p-3.5 dark:border-[#1F2633] dark:bg-[#0B0D12]">
            <div className="flex items-center gap-2">
              {SWATCHES.map((s, idx) => (
                <button
                  key={s.hex}
                  type="button"
                  aria-label={`Select color ${s.hex}`}
                  onClick={() => setSelectedSwatch(idx)}
                  style={{ backgroundColor: s.hex }}
                  className={`h-8 w-8 rounded-full border transition ${
                    selectedSwatch === idx
                      ? "scale-110 border-[#4F46E5] ring-2 ring-indigo-500/40"
                      : "border-[#CBD5E1] dark:border-[#2E3749]"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-[0.72rem] text-[#475569] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#94A0B8]">
                {SWATCHES[selectedSwatch].ratio}
              </span>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(SWATCHES[selectedSwatch].hex);
                  } catch {
                  }
                  setSwatchCopied(true);
                  window.setTimeout(() => setSwatchCopied(false), 1200);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 font-mono text-xs text-[#0F172A] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#F3F5F8]"
              >
                {swatchCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {SWATCHES[selectedSwatch].hex}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href="/tools/window-snap"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0F172A] no-underline hover:text-[#4F46E5] dark:text-[#F3F5F8] dark:hover:text-[#818CF8]"
              >
                Window Snapper <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A0B8]">
                Arrange windows into halves, thirds, or center with one shortcut.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#E2E8F0] bg-[#F8F9FC] px-2.5 py-0.5 text-[0.72rem] font-medium text-[#475569] dark:border-[#1F2633] dark:bg-[#0B0D12] dark:text-[#94A0B8]">
              Desktop Only
            </span>
          </div>
          <div className="space-y-2.5">
            <div className="relative h-20 w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8F9FC] p-1.5 dark:border-[#1F2633] dark:bg-[#0B0D12]">
              <div
                className="h-full rounded-lg bg-[#4F46E5]/85 transition-all duration-200 dark:bg-[#6366F1]/85"
                style={{
                  width: snapZone === "third" ? "33%" : snapZone === "center" ? "60%" : "49%",
                  marginLeft:
                    snapZone === "right" ? "51%" : snapZone === "center" ? "20%" : "0%",
                }}
              />
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["left", "right", "third", "center"] as const).map((z) => (
                <button
                  key={z}
                  type="button"
                  onClick={() => setSnapZone(z)}
                  className={`rounded-full border px-2.5 py-1 text-xs capitalize transition ${
                    snapZone === z
                      ? "border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]"
                      : "border-[#E2E8F0] text-[#475569] dark:border-[#1F2633] dark:text-[#94A0B8]"
                  }`}
                >
                  {z}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href="/tools/smart-system-cleaner"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0F172A] no-underline hover:text-[#4F46E5] dark:text-[#F3F5F8] dark:hover:text-[#818CF8]"
              >
                System Cleaner <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A0B8]">
                Categorized SAFE vs REVIEW cleanup with Recycle Bin / Trash protection and Undo.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#E2E8F0] bg-[#F8F9FC] px-2.5 py-0.5 text-[0.72rem] font-medium text-[#475569] dark:border-[#1F2633] dark:bg-[#0B0D12] dark:text-[#94A0B8]">
              Desktop Only
            </span>
          </div>
          <div className="space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8F9FC] p-3.5 text-xs dark:border-[#1F2633] dark:bg-[#0B0D12]">
            <div className="flex items-center justify-between">
              <span className={cleaned ? "line-through opacity-50" : "text-[#0F172A] dark:text-[#F3F5F8]"}>
                App Caches · 1.8 GB
              </span>
              <span className="rounded-full border border-indigo-200/80 bg-indigo-50/70 px-2 py-0.5 font-mono text-[0.72rem] text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.14] dark:text-[#818CF8]">
                SAFE
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#475569] dark:text-[#94A0B8]">Old Downloads · 640 MB</span>
              <span className="rounded-full border border-[#E2E8F0] px-2 py-0.5 font-mono text-[0.72rem] text-[#475569] dark:border-[#1F2633] dark:text-[#94A0B8]">
                REVIEW
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCleaned((v) => !v)}
              className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 font-medium text-[#0F172A] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#F3F5F8]"
            >
              {cleaned ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" /> Undo Last Clean
                </>
              ) : (
                <>
                  <Trash2 className="h-3.5 w-3.5" /> Preview Trash Clean
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1F2633] dark:bg-[#121620]">
          <div className="flex items-start justify-between gap-2">
            <div>
              <Link
                href="/tools/keep-awake"
                className="inline-flex items-center gap-1 text-base font-semibold text-[#0F172A] no-underline hover:text-[#4F46E5] dark:text-[#F3F5F8] dark:hover:text-[#818CF8]"
              >
                Focus &amp; Awake Toggles <ArrowUpRight className="h-4 w-4 opacity-50" />
              </Link>
              <p className="mt-1 text-xs text-[#475569] dark:text-[#94A0B8]">
                One-tap switches to keep your display awake or hide desktop clutter.
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#E2E8F0] bg-[#F8F9FC] px-2.5 py-0.5 text-[0.72rem] font-medium text-[#475569] dark:border-[#1F2633] dark:bg-[#0B0D12] dark:text-[#94A0B8]">
              Desktop Only
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "awake", label: "Keep Awake" },
                { key: "icons", label: "Hide Icons" },
                { key: "present", label: "Presentation" },
                { key: "dark", label: "Dark Mode" },
              ] as const
            ).map((item) => {
              const on = toggles[item.key];
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() =>
                    setToggles((prev) => ({ ...prev, [item.key]: !prev[item.key] }))
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    on
                      ? "border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]"
                      : "border-[#E2E8F0] bg-[#F8F9FC] text-[#475569] dark:border-[#1F2633] dark:bg-[#0B0D12] dark:text-[#94A0B8]"
                  }`}
                >
                  <Shield className="h-3 w-3 opacity-80" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
