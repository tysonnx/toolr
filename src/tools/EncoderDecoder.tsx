"use client";
import { useState } from "react";
import { Copy, Check, ArrowRightLeft } from "lucide-react";

type Mode = "base64" | "url";

function encodeValue(input: string, mode: Mode): string {
  if (mode === "url") return encodeURIComponent(input);
  const bytes = new TextEncoder().encode(input);
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary);
}

function decodeValue(input: string, mode: Mode): string {
  if (mode === "url") return decodeURIComponent(input);
  const binary = atob(input.trim());
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

export default function EncoderDecoder() {
  const [mode, setMode] = useState<Mode>("base64");
  const [input, setInput] = useState("hello world");
  const [output, setOutput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const run = (direction: "encode" | "decode") => {
    try {
      const result =
        direction === "encode"
          ? encodeValue(input, mode)
          : decodeValue(input, mode);
      setOutput(result);
      setError(null);
    } catch (e) {
      setError((e as Error).message || "Invalid input for decoding.");
    }
  };

  const swap = () => {
    if (!output) return;
    setInput(output);
    setOutput("");
    setError(null);
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            ["base64", "Base64"],
            ["url", "URL Encode"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => {
              setMode(id);
              setError(null);
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              mode === id
                ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950"
                : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            {label}
          </button>
        ))}

        <div className="ml-auto flex gap-2">
          <button
            onClick={() => run("encode")}
            className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            Encode
          </button>
          <button
            onClick={() => run("decode")}
            className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
          >
            Decode
          </button>
          <button
            onClick={swap}
            disabled={!output}
            className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 disabled:opacity-30"
            title="Swap output into input"
          >
            <ArrowRightLeft className="h-3.5 w-3.5" /> Swap
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Input</label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="h-52 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">Output</label>
            <button
              onClick={copy}
              disabled={!output}
              className="inline-flex items-center gap-1 text-[11px] text-zinc-600 dark:text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400 disabled:opacity-30"
            >
              {copied ? (
                <Check className="h-3 w-3 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <textarea
            value={output}
            readOnly
            placeholder="Result appears here..."
            spellCheck={false}
            className="h-52 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300 outline-none"
          />
        </div>
      </div>
    </div>
  );
}