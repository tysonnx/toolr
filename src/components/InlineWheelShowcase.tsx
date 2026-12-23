"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Upload } from "lucide-react";
import { detectWheelGroup, type WheelGroup } from "@/config/wheelActions";
import { setPendingFile } from "@/lib/pipeline";

type ShowcaseTab =
  | "pdf"
  | "image"
  | "video"
  | "audio"
  | "text"
  | "files"
  | "money"
  | "everyday"
  | "dev";

interface SliceItem {
  slug: string;
  label: string;
  subtitle: string;
}

const TABS: Array<{ id: ShowcaseTab; label: string }> = [
  { id: "pdf", label: "PDF" },
  { id: "image", label: "Image" },
  { id: "video", label: "Video" },
  { id: "audio", label: "Audio" },
  { id: "text", label: "Text" },
  { id: "files", label: "Files" },
  { id: "money", label: "Money" },
  { id: "everyday", label: "Everyday" },
  { id: "dev", label: "Developer" },
];

const SHOWCASE_SLICES: Record<ShowcaseTab, SliceItem[]> = {
  pdf: [
    { slug: "merge-pdf", label: "Merge PDF", subtitle: "Combine files" },
    { slug: "compress-pdf", label: "Compress", subtitle: "Reduce size" },
    { slug: "pdf-to-images", label: "To Images", subtitle: "PNG/JPG ZIP" },
    { slug: "sign-pdf", label: "Sign PDF", subtitle: "Add signature" },
    { slug: "split-pdf", label: "Split PDF", subtitle: "Extract pages" },
    { slug: "redact-pdf", label: "Redact", subtitle: "Mask text" },
    { slug: "organize-pdf", label: "Organize", subtitle: "Reorder pages" },
    { slug: "pdf-watermark", label: "Watermark", subtitle: "Stamp pages" },
  ],
  image: [
    { slug: "share-safely", label: "Share Safely", subtitle: "Blur private" },
    { slug: "image-fit-100kb", label: "Fit 100 KB", subtitle: "Portal limit" },
    { slug: "background-remover", label: "Remove BG", subtitle: "Clean cutout" },
    { slug: "image-converter", label: "Convert", subtitle: "PNG/JPG/WebP" },
    { slug: "image-compressor", label: "Compress", subtitle: "Quality slider" },
    { slug: "exif-remover", label: "Strip EXIF", subtitle: "Clean meta" },
    { slug: "image-cropper", label: "Crop", subtitle: "Frame & ratio" },
    { slug: "image-color-picker", label: "Color Picker", subtitle: "HEX & ratio" },
  ],
  video: [
    { slug: "video-compressor", label: "Compress", subtitle: "Under 25 MB" },
    { slug: "video-to-gif", label: "Video to GIF", subtitle: "Trim & export" },
    { slug: "screen-recorder", label: "Record", subtitle: "Screen capture" },
    { slug: "video-frame-capture", label: "Thumbnail", subtitle: "Grab frame" },
    { slug: "media-inspector", label: "Inspect", subtitle: "Track info" },
    { slug: "subtitle-shifter", label: "Subtitles", subtitle: "Shift .SRT" },
    { slug: "video-speed-calc", label: "Speed Calc", subtitle: "Length math" },
    { slug: "timecode-calculator", label: "Timecode", subtitle: "FPS frames" },
  ],
  audio: [
    { slug: "audio-cutter", label: "Trim Audio", subtitle: "Slice WAV/MP3" },
    { slug: "voice-recorder", label: "Record", subtitle: "Microphone" },
    { slug: "audio-waveform", label: "Waveform", subtitle: "PNG visual" },
    { slug: "tone-generator", label: "Tone Gen", subtitle: "Test Hz wave" },
    { slug: "white-noise", label: "Focus Sound", subtitle: "Noise mixer" },
    { slug: "metronome", label: "Metronome", subtitle: "BPM click" },
    { slug: "bpm-tapper", label: "BPM Tap", subtitle: "Tap tempo" },
    { slug: "speech-to-text", label: "Transcribe", subtitle: "Browser STT" },
  ],
  text: [
    { slug: "clipboard-history", label: "Clipboard", subtitle: "Local vault" },
    { slug: "ocr-extract-text", label: "OCR Text", subtitle: "Image to text" },
    { slug: "word-counter", label: "Word Count", subtitle: "Stats & time" },
    { slug: "case-converter", label: "Case", subtitle: "Title / camel" },
    { slug: "diff-checker", label: "Diff", subtitle: "Compare text" },
    { slug: "markdown-preview", label: "Markdown", subtitle: "Live preview" },
    { slug: "find-replace", label: "Find / Replace", subtitle: "With regex" },
    { slug: "text-to-speech", label: "Read Aloud", subtitle: "Browser TTS" },
  ],
  files: [
    { slug: "duplicate-finder", label: "Duplicates", subtitle: "SHA-256 scan" },
    { slug: "batch-rename", label: "Batch Rename", subtitle: "Export ZIP" },
    { slug: "zip-tool", label: "ZIP Tool", subtitle: "Pack / unpack" },
    { slug: "file-compressor", label: "Compress", subtitle: "Shrink files" },
    { slug: "hash-verifier", label: "Checksum", subtitle: "Verify digest" },
    { slug: "csv-to-json", label: "CSV → JSON", subtitle: "Convert data" },
    { slug: "json-formatter", label: "JSON", subtitle: "Format & lint" },
    { slug: "smart-system-cleaner", label: "Sys Cleaner", subtitle: "Desktop Only" },
  ],
  money: [
    { slug: "expense-splitter", label: "Split Bills", subtitle: "Group settle" },
    { slug: "loan-emi", label: "Loan / EMI", subtitle: "Interest plan" },
    { slug: "compound-interest", label: "Compound", subtitle: "Growth chart" },
    { slug: "sip-calculator", label: "SIP Calc", subtitle: "Monthly plan" },
    { slug: "salary-to-hourly", label: "Salary Rate", subtitle: "Hourly math" },
    { slug: "invoice-generator", label: "Invoice", subtitle: "Export PDF" },
    { slug: "budget-planner", label: "Budget", subtitle: "Monthly split" },
    { slug: "margin-markup", label: "Margin", subtitle: "Profit math" },
  ],
  everyday: [
    { slug: "qr-generator", label: "QR Code", subtitle: "URL / text" },
    { slug: "unit-converter", label: "Units", subtitle: "Length / temp" },
    { slug: "world-clock", label: "World Clock", subtitle: "Timezones" },
    { slug: "signature-pad", label: "Signature", subtitle: "Draw PNG" },
    { slug: "age-calculator", label: "Age Calc", subtitle: "Exact span" },
    { slug: "todo-list", label: "To-Do List", subtitle: "Local tasks" },
    { slug: "window-snap", label: "Window Snap", subtitle: "Desktop Only" },
    { slug: "keep-awake", label: "Keep Awake", subtitle: "Desktop Only" },
  ],
  dev: [
    { slug: "password-generator", label: "Passwords", subtitle: "CSPRNG key" },
    { slug: "json-formatter", label: "JSON", subtitle: "Validate/fmt" },
    { slug: "crypto-toolkit", label: "Crypto/JWT", subtitle: "Web Crypto" },
    { slug: "regex-tester", label: "Regex", subtitle: "Live matches" },
    { slug: "encoder-decoder", label: "Base64/URL", subtitle: "Encode/dec" },
    { slug: "uuid-generator", label: "UUID Gen", subtitle: "Bulk v4 IDs" },
    { slug: "cron-parser", label: "Cron", subtitle: "Schedule text" },
    { slug: "sql-formatter", label: "SQL", subtitle: "Prettify" },
  ],
};

function mapWheelGroupToTab(group: WheelGroup): ShowcaseTab {
  if (group === "pdf") return "pdf";
  if (group === "image") return "image";
  if (group === "video") return "video";
  if (group === "audio") return "audio";
  if (group === "text") return "text";
  return "files";
}

export default function InlineWheelShowcase() {
  const router = useRouter();
  const [tab, setTab] = useState<ShowcaseTab>("pdf");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  const slices = SHOWCASE_SLICES[tab];
  const activeTabLabel = TABS.find((t) => t.id === tab)?.label ?? "Dial";
  const activeSlice = hoveredIdx !== null ? slices[hoveredIdx] : null;
  const radius = 166;

  const handleDrop = (file: File | undefined) => {
    setDragging(false);
    if (!file) return;
    setPendingFile(file);
    setTab(mapWheelGroupToTab(detectWheelGroup(file)));
  };

  return (
    <section id="wheel" className="scroll-mt-24 space-y-8 text-center">
      <div className="space-y-2">
        <h2 className="text-3xl font-semibold tracking-tight text-[#0F172A] sm:text-4xl dark:text-[#F3F5F8]">
          Spin the dial and run a tool.
        </h2>
        <p className="text-sm text-[#475569] sm:text-base dark:text-[#94A0B8]">
          Pick a workflow below, then click any slice—or drop a file directly onto the dial.
        </p>
      </div>

      <div className="no-scrollbar mx-auto flex max-w-full items-center justify-start gap-1.5 overflow-x-auto pb-1 sm:justify-center">
        {TABS.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setHoveredIdx(null);
              }}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                active
                  ? "border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]"
                  : "border-[#E2E8F0] bg-white text-[#475569] hover:border-[#4F46E5]/50 hover:text-[#0F172A] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#94A0B8] dark:hover:border-[#6366F1]/50 dark:hover:text-[#F3F5F8]"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          handleDrop(e.dataTransfer.files[0]);
        }}
        className="mx-auto flex flex-col items-center"
      >
        <div className="relative hidden h-[440px] w-[440px] items-center justify-center sm:flex">
          <div
            className={`absolute inset-2 rounded-full border transition ${
              dragging
                ? "border-[#4F46E5] bg-indigo-500/[0.08] dark:border-[#6366F1] dark:bg-indigo-500/[0.14]"
                : "border-[#E2E8F0] bg-white/85 shadow-sm dark:border-[#1F2633] dark:bg-[#121620]/80"
            }`}
          />
          <div className="pointer-events-none absolute inset-14 rounded-full border border-dashed border-[#CBD5E1] dark:border-[#2E3749]" />

          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              initial={{ rotate: -14, scale: 0.92, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 14, scale: 0.94, opacity: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {slices.map((slice, idx) => {
                const angle = (idx / slices.length) * Math.PI * 2 - Math.PI / 2;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const isActive = hoveredIdx === idx;

                return (
                  <motion.button
                    key={slice.slug}
                    type="button"
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.97 }}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onMouseLeave={() => setHoveredIdx(null)}
                    onFocus={() => setHoveredIdx(idx)}
                    onClick={() => router.push(`/tools/${slice.slug}`)}
                    style={{ x, y }}
                    className={`absolute z-10 flex w-32 flex-col items-center justify-center rounded-2xl border px-3 py-2.5 text-center shadow-sm backdrop-blur-md transition-colors ${
                      isActive
                        ? "border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]"
                        : "border-[#E2E8F0] bg-white/95 text-[#0F172A] dark:border-[#1F2633] dark:bg-[#171C28]/95 dark:text-[#F3F5F8]"
                    }`}
                  >
                    <span className="max-w-full truncate text-xs font-semibold leading-tight">
                      {slice.label}
                    </span>
                    <span
                      className={`mt-0.5 max-w-full truncate text-[0.72rem] leading-tight ${
                        isActive ? "text-indigo-100" : "text-[#475569] dark:text-[#94A0B8]"
                      }`}
                    >
                      {slice.subtitle}
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-[#E2E8F0] bg-white p-4 text-center shadow-lg dark:border-[#1F2633] dark:bg-[#0B0D12]">
            {dragging ? (
              <>
                <Upload className="mb-1.5 h-5 w-5 text-[#4F46E5] dark:text-[#818CF8]" />
                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                  Drop to route
                </span>
              </>
            ) : activeSlice ? (
              <>
                <span className="text-xs font-semibold text-[#4F46E5] dark:text-[#818CF8]">
                  {activeSlice.label}
                </span>
                <span className="mt-1 text-[0.74rem] text-[#475569] dark:text-[#94A0B8]">
                  {activeSlice.subtitle}
                </span>
              </>
            ) : (
              <>
                <span className="text-sm font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                  {activeTabLabel}
                </span>
                <span className="mt-1 text-[0.72rem] text-[#475569] dark:text-[#94A0B8]">
                  Drop a file or pick
                </span>
              </>
            )}
          </div>
        </div>

        <div className="grid w-full max-w-md grid-cols-2 gap-2.5 sm:hidden">
          {slices.map((slice) => (
            <button
              key={slice.slug}
              type="button"
              onClick={() => router.push(`/tools/${slice.slug}`)}
              className="flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-white px-3 py-3 text-center transition hover:border-[#4F46E5]/60 dark:border-[#1F2633] dark:bg-[#121620] dark:hover:border-[#6366F1]/60"
            >
              <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                {slice.label}
              </span>
              <span className="mt-0.5 text-[0.72rem] text-[#475569] dark:text-[#94A0B8]">
                {slice.subtitle}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
