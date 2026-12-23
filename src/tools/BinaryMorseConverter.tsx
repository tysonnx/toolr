"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

const MORSE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
  K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-",
  U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  "0": "-----", "1": ".----", "2": "..---", "3": "...--", "4": "....-", "5": ".....", "6": "-....",
  "7": "--...", "8": "---..", "9": "----.", " ": "/",
};

export default function BinaryMorseConverter() {
  const [text, setText] = useState("TOOLR SOS");
  const [mode, setMode] = useState<"binary" | "morse">("morse");
  const [copied, setCopied] = useState(false);

  const output =
    mode === "binary"
      ? Array.from(text).map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")).join(" ")
      : text.toUpperCase().split("").map((c) => MORSE[c] || c).join(" ");

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setMode("morse")} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${mode === "morse" ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>Morse Code</button>
        <button onClick={() => setMode("binary")} className={`rounded-lg px-4 py-1.5 text-xs font-semibold ${mode === "binary" ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>Binary (8-bit)</button>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <textarea value={text} onChange={(e) => setText(e.target.value)} className="h-28 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 text-sm text-zinc-900 dark:text-zinc-100" />
      <textarea readOnly value={output} className="h-36 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-sm text-emerald-700 dark:text-emerald-300" />
    </div>
  );
}
