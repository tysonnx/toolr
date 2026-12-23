"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CircleDot, Settings2, Upload, X } from "lucide-react";
import {
  WHEEL_ACTIONS,
  WHEEL_GROUP_LABELS,
  detectWheelGroup,
  type WheelGroup,
} from "@/config/wheelActions";
import { setPendingFile } from "@/lib/pipeline";

const HOTKEY_STORAGE_KEY = "toolr:wheel-hotkey";
const HOTKEY_PRESETS = ["Shift+Z", "Alt+Space", "Ctrl+Shift+Space"] as const;

function loadHotkey(): string {
  if (typeof window === "undefined") return "Shift+Z";
  try {
    const saved = localStorage.getItem(HOTKEY_STORAGE_KEY);
    return saved && saved.trim() ? saved.trim() : "Shift+Z";
  } catch {
    return "Shift+Z";
  }
}

function matchesHotkey(e: KeyboardEvent, hotkey: string): boolean {
  const parts = hotkey.toLowerCase().split("+").map((p) => p.trim());
  const needShift = parts.includes("shift");
  const needAlt = parts.includes("alt");
  const needCtrl = parts.includes("ctrl") || parts.includes("cmd") || parts.includes("meta");
  const keyPart = parts.find((p) => !["shift", "alt", "ctrl", "cmd", "meta"].includes(p)) ?? "";

  if (e.shiftKey !== needShift) return false;
  if (e.altKey !== needAlt) return false;
  if ((e.ctrlKey || e.metaKey) !== needCtrl) return false;

  const actualKey = e.key === " " ? "space" : e.key.toLowerCase();
  return actualKey === keyPart;
}

export default function RadialWheel() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<WheelGroup>("default");
  const [droppedFile, setDroppedFile] = useState<File | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [draggingOver, setDraggingOver] = useState(false);
  const [showHotkeyMenu, setShowHotkeyMenu] = useState(false);
  const [hotkey, setHotkey] = useState<string>(() => loadHotkey());

  const openWheel = (nextGroup?: WheelGroup) => {
    if (nextGroup) setGroup(nextGroup);
    setOpen(true);
    try {
      navigator.vibrate?.(12);
    } catch {
    }
  };

  const closeWheel = () => {
    setOpen(false);
    setHoveredIdx(null);
    setDraggingOver(false);
    setShowHotkeyMenu(false);
  };

  useEffect(() => {
    const onOpenEvent = () => openWheel("default");
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (e.key === "Escape" && open) {
        closeWheel();
        return;
      }

      if (isTyping && hotkey === "Shift+Z") return;
      if (matchesHotkey(e, hotkey)) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    };

    window.addEventListener("toolr:open-wheel", onOpenEvent);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("toolr:open-wheel", onOpenEvent);
      window.removeEventListener("keydown", onKey);
    };
  }, [hotkey, open]);

  const handleDropFile = (file: File | undefined) => {
    if (!file) return;
    setDroppedFile(file);
    setGroup(detectWheelGroup(file));
    setDraggingOver(false);
    setOpen(true);
    try {
      navigator.vibrate?.(18);
    } catch {
    }
  };

  const selectSlice = (slug: string) => {
    if (droppedFile) {
      setPendingFile(droppedFile);
    }
    try {
      navigator.vibrate?.(10);
    } catch {
    }
    closeWheel();
    setDroppedFile(null);
    router.push(`/tools/${slug}`);
  };

  const saveHotkey = (value: string) => {
    setHotkey(value);
    try {
      localStorage.setItem(HOTKEY_STORAGE_KEY, value);
    } catch {
    }
  };

  const slices = WHEEL_ACTIONS[group] ?? WHEEL_ACTIONS.default;
  const radius = 148;
  const activeSlice = hoveredIdx !== null ? slices[hoveredIdx] : null;

  return (
    <>
      <button
        type="button"
        onMouseEnter={() => {
          if (!open) openWheel("default");
        }}
        onClick={() => openWheel("default")}
        onDragOver={(e) => {
          e.preventDefault();
          openWheel();
          setDraggingOver(true);
        }}
        aria-label={`Open Radial Wheel (${hotkey})`}
        title={`Radial Wheel (${hotkey})`}
        className="fixed left-0 top-1/2 z-30 hidden h-24 w-2 -translate-y-1/2 rounded-r-full bg-[#4F46E5]/55 transition-all hover:w-3.5 hover:bg-[#4F46E5] lg:block dark:bg-[#6366F1]/55 dark:hover:bg-[#818CF8]"
      />

      <button
        type="button"
        onClick={() => openWheel("default")}
        aria-label="Open Radial Wheel"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-4 z-40 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-[#fafaf8]/90 px-3.5 py-2.5 text-xs font-medium text-stone-900 shadow-lg shadow-stone-900/10 backdrop-blur-md transition hover:border-stone-500 lg:hidden dark:border-white/[0.14] dark:bg-[#18181b]/90 dark:text-zinc-100 dark:shadow-black/50"
      >
        <CircleDot className="h-4 w-4" />
        <span>Wheel</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeWheel}
            onDragOver={(e) => {
              e.preventDefault();
              setDraggingOver(true);
            }}
            onDragLeave={() => setDraggingOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              handleDropFile(e.dataTransfer.files[0]);
            }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-stone-950/35 px-4 backdrop-blur-sm dark:bg-black/65"
          >
            <motion.div
              initial={{ scale: 0.82, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.86, opacity: 0 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center gap-5"
            >
              <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-stone-300/80 bg-[#fafaf8]/90 p-1 shadow-lg backdrop-blur-md dark:border-white/[0.12] dark:bg-[#18181b]/90">
                {(Object.keys(WHEEL_GROUP_LABELS) as WheelGroup[]).map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGroup(g)}
                    className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                      group === g
                        ? "bg-[#4F46E5] text-white dark:bg-[#6366F1]"
                        : "text-[#475569] hover:text-[#0F172A] dark:text-[#94A0B8] dark:hover:text-[#F3F5F8]"
                    }`}
                  >
                    {WHEEL_GROUP_LABELS[g].replace(" Actions", "")}
                  </button>
                ))}
              </div>

              <div className="relative flex h-[380px] w-[380px] max-w-[92vw] items-center justify-center sm:h-[420px] sm:w-[420px]">
                <div
                  className={`absolute inset-4 rounded-full border transition ${
                    draggingOver
                      ? "border-stone-900 bg-stone-100/80 dark:border-zinc-100 dark:bg-white/[0.08]"
                      : "border-stone-300/80 bg-[#fafaf8]/75 backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#18181b]/80"
                  }`}
                />

                {slices.map((slice, idx) => {
                  const angle = (idx / slices.length) * Math.PI * 2 - Math.PI / 2;
                  const x = Math.cos(angle) * radius;
                  const y = Math.sin(angle) * radius;
                  const isActive = hoveredIdx === idx;

                  return (
                    <motion.button
                      key={`${group}-${slice.slug}`}
                      type="button"
                      initial={{ scale: 0.6, opacity: 0, x: 0, y: 0 }}
                      animate={{
                        scale: isActive ? 1.07 : 1,
                        opacity: 1,
                        x,
                        y,
                      }}
                      exit={{ scale: 0.6, opacity: 0, x: 0, y: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 26,
                        delay: idx * 0.018,
                      }}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      onFocus={() => setHoveredIdx(idx)}
                      onClick={() => selectSlice(slice.slug)}
                      className={`absolute z-10 flex w-28 flex-col items-center justify-center rounded-2xl border px-2.5 py-2 text-center shadow-md backdrop-blur-md transition-colors sm:w-32 ${
                        isActive
                          ? "border-[#4F46E5] bg-[#4F46E5] text-white dark:border-[#6366F1] dark:bg-[#6366F1]"
                          : "border-[#E2E8F0] bg-white/95 text-[#0F172A] hover:border-[#4F46E5]/60 dark:border-[#1F2633] dark:bg-[#171C28]/95 dark:text-[#F3F5F8] dark:hover:border-[#6366F1]/60"
                      }`}
                    >
                      <span className="truncate text-xs font-semibold leading-tight">
                        {slice.label}
                      </span>
                      <span
                        className={`truncate text-[0.72rem] leading-tight ${
                          isActive
                            ? "text-indigo-100"
                            : "text-[#475569] dark:text-[#94A0B8]"
                        }`}
                      >
                        {slice.subtitle}
                      </span>
                    </motion.button>
                  );
                })}

                <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border border-stone-300/90 bg-white/95 p-3 text-center shadow-xl dark:border-white/[0.14] dark:bg-[#111113]/95">
                  {draggingOver ? (
                    <>
                      <Upload className="mb-1 h-5 w-5 text-stone-800 dark:text-zinc-100" />
                      <span className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                        Drop file
                      </span>
                    </>
                  ) : activeSlice ? (
                    <>
                      <span className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                        {activeSlice.label}
                      </span>
                      <span className="mt-0.5 text-[0.72rem] text-stone-500 dark:text-zinc-400">
                        {activeSlice.subtitle}
                      </span>
                    </>
                  ) : droppedFile ? (
                    <>
                      <span className="max-w-full truncate text-xs font-semibold text-stone-900 dark:text-zinc-100">
                        {droppedFile.name}
                      </span>
                      <span className="mt-0.5 text-[0.72rem] text-stone-500 dark:text-zinc-400">
                        Pick action
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-xs font-semibold text-stone-900 dark:text-zinc-100">
                        {WHEEL_GROUP_LABELS[group]}
                      </span>
                      <span className="mt-0.5 text-[0.72rem] text-stone-500 dark:text-zinc-400">
                        Drop file or click
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowHotkeyMenu((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-[#fafaf8]/90 px-3 py-1.5 text-xs text-stone-700 backdrop-blur-md transition hover:border-stone-500 dark:border-white/[0.12] dark:bg-[#18181b]/90 dark:text-zinc-300"
                >
                  <Settings2 className="h-3.5 w-3.5" /> Hotkey: <span className="font-mono">{hotkey}</span>
                </button>
                <button
                  type="button"
                  onClick={closeWheel}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-[#fafaf8]/90 px-3 py-1.5 text-xs text-stone-700 backdrop-blur-md transition hover:border-stone-500 dark:border-white/[0.12] dark:bg-[#18181b]/90 dark:text-zinc-300"
                >
                  <X className="h-3.5 w-3.5" /> Close
                </button>
              </div>

              {showHotkeyMenu && (
                <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-stone-300/80 bg-[#fafaf8]/95 p-2 shadow-xl dark:border-white/[0.12] dark:bg-[#18181b]/95">
                  {HOTKEY_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        saveHotkey(preset);
                        setShowHotkeyMenu(false);
                      }}
                      className={`rounded-lg px-2.5 py-1 font-mono text-xs transition ${
                        hotkey === preset
                          ? "bg-stone-900 text-stone-50 dark:bg-zinc-100 dark:text-zinc-950"
                          : "text-stone-600 hover:bg-stone-200/70 dark:text-zinc-400 dark:hover:bg-white/[0.08]"
                      }`}
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
