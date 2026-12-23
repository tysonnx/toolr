"use client";
import { useCallback, useState } from "react";

const PIN_KEY = "toolr:pinned";
const RECENT_KEY = "toolr:recent";

function readStorage(key: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function useLocalTools() {
  const [pinned, setPinned] = useState<string[]>(() => readStorage(PIN_KEY));
  const [recent, setRecent] = useState<string[]>(() => readStorage(RECENT_KEY));

  const togglePin = useCallback((slug: string) => {
    setPinned((prev) => {
      const next = prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [slug, ...prev];
      localStorage.setItem(PIN_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const pushRecent = useCallback((slug: string) => {
    setRecent((prev) => {
      if (prev[0] === slug) return prev;
      const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 6);
      localStorage.setItem(RECENT_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { pinned, recent, togglePin, pushRecent };
}