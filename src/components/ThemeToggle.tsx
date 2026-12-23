"use client";

import { Moon, Sun } from "lucide-react";

const THEME_KEY = "toolr:theme";

export default function ThemeToggle() {
  const toggleTheme = () => {
    const root = document.documentElement;
    const isDark = root.classList.contains("dark");
    const next = isDark ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle Obsidian dark and Alabaster light theme"
      title="Obsidian / Alabaster theme"
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#475569] transition hover:border-[#4F46E5]/50 hover:text-[#4F46E5] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#94A0B8] dark:hover:border-[#6366F1]/50 dark:hover:text-[#818CF8]"
    >
      <Sun className="hidden h-4 w-4 dark:block" />
      <Moon className="block h-4 w-4 dark:hidden" />
    </button>
  );
}
