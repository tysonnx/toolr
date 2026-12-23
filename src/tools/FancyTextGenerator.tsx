"use client";
import { useState } from "react";
import { Check } from "lucide-react";

function shiftUnicode(text: string, upperStart: number, lowerStart: number) {
  return Array.from(text)
    .map((ch) => {
      const c = ch.charCodeAt(0);
      if (c >= 65 && c <= 90) return String.fromCodePoint(upperStart + (c - 65));
      if (c >= 97 && c <= 122) return String.fromCodePoint(lowerStart + (c - 97));
      return ch;
    })
    .join("");
}

const STYLES = [
  { name: "Bold", fn: (s: string) => shiftUnicode(s, 0x1d400, 0x1d41a) },
  { name: "Italic", fn: (s: string) => shiftUnicode(s, 0x1d434, 0x1d44e) },
  { name: "Bold Italic", fn: (s: string) => shiftUnicode(s, 0x1d468, 0x1d482) },
  { name: "Monospace", fn: (s: string) => shiftUnicode(s, 0x1d670, 0x1d68a) },
  { name: "Script", fn: (s: string) => shiftUnicode(s, 0x1d4d0, 0x1d4ea) },
  { name: "Fullwidth", fn: (s: string) => Array.from(s).map((c) => (c.charCodeAt(0) >= 33 && c.charCodeAt(0) <= 126 ? String.fromCodePoint(c.charCodeAt(0) + 0xfee0) : c)).join("") },
  { name: "Strikethrough", fn: (s: string) => Array.from(s).map((c) => c + "\u0336").join("") },
  { name: "Underline", fn: (s: string) => Array.from(s).map((c) => c + "\u0332").join("") },
];

export default function FancyTextGenerator() {
  const [input, setInput] = useState("Toolr stays fast and private");
  const [copied, setCopied] = useState<string | null>(null);

  const copy = async (name: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(name);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-4">
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type text to stylize..."
        className="w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500/60"
      />
      <div className="grid gap-3 sm:grid-cols-2">
        {STYLES.map((style) => {
          const val = style.fn(input);
          return (
            <button
              key={style.name}
              onClick={() => copy(style.name, val)}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 text-left transition hover:border-emerald-500/50"
            >
              <div className="flex items-center justify-between text-[11px] text-zinc-500">
                <span>{style.name}</span>
                {copied === style.name && <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400"><Check className="h-3 w-3" /> Copied</span>}
              </div>
              <p className="mt-1.5 text-sm text-zinc-900 dark:text-zinc-100 break-words">{val}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
