"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Copy,
  Check,
  Minimize2,
  Maximize2,
  ArrowDownAZ,
  FileCode2,
  QrCode,
  Download,
} from "lucide-react";
import { consumePipeline, sendToPipeline } from "@/lib/pipeline";

const DEFAULT_JSON = '{"toolr":"fast","private":true,"cost":0}';

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value !== null && typeof value === "object") {
    return Object.keys(value as Record<string, unknown>)
      .sort()
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortKeys((value as Record<string, unknown>)[key]);
        return acc;
      }, {});
  }
  return value;
}

function inferTsType(value: unknown, indent = 2): string {
  if (value === null) return "null";
  if (Array.isArray(value)) {
    if (value.length === 0) return "unknown[]";
    const inner = inferTsType(value[0], indent);
    return inner.includes("\n") ? `Array<${inner}>` : `${inner}[]`;
  }
  if (typeof value === "object") {
    const pad = " ".repeat(indent);
    const closePad = " ".repeat(indent - 2);
    const entries = Object.entries(value as Record<string, unknown>).map(
      ([k, v]) =>
        `${pad}${/^[a-zA-Z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)}: ${inferTsType(v, indent + 2)};`
    );
    return `{\n${entries.join("\n")}\n${closePad}}`;
  }
  return typeof value;
}

export default function JsonFormatter() {
  const router = useRouter();
  const [input, setInput] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_JSON;
    return consumePipeline("json")?.value || DEFAULT_JSON;
  });
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [tsOutput, setTsOutput] = useState<string | null>(null);

  const stats = useMemo(() => {
    const bytes = new Blob([input]).size;
    const lines = input.split("\n").length;
    return { bytes, lines };
  }, [input]);

  const transform = (spaces?: number, sort = false) => {
    try {
      const parsed = JSON.parse(input);
      const result = sort ? sortKeys(parsed) : parsed;
      setInput(JSON.stringify(result, null, spaces));
      setError(null);
      setTsOutput(null);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const generateTs = () => {
    try {
      const parsed = JSON.parse(input);
      const typeDef = inferTsType(parsed);
      setTsOutput(
        typeDef.startsWith("{")
          ? `export interface Root ${typeDef}`
          : `export type Root = ${typeDef};`
      );
      setError(null);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const sendToQr = () => {
    sendToPipeline({ type: "url", value: input, from: "json-formatter" });
    router.push("/tools/qr-generator");
  };

  const downloadJson = () => {
    const blob = new Blob([input], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          onClick={() => transform(2)}
          className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
        >
          <Maximize2 className="h-3.5 w-3.5" /> Prettify
        </button>
        <button
          onClick={() => transform(undefined)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          <Minimize2 className="h-3.5 w-3.5" /> Minify
        </button>
        <button
          onClick={() => transform(2, true)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          <ArrowDownAZ className="h-3.5 w-3.5" /> Sort Keys
        </button>
        <button
          onClick={generateTs}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20"
        >
          <FileCode2 className="h-3.5 w-3.5" /> To TypeScript
        </button>
        <button
          onClick={sendToQr}
          className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
        >
          <QrCode className="h-3.5 w-3.5" /> Send to QR
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={downloadJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
          >
            <Download className="h-3.5 w-3.5" /> Download
          </button>
          <button
            onClick={() => copy(tsOutput ?? input)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
          Invalid JSON: {error}
        </div>
      )}

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        spellCheck={false}
        className="h-80 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
      />

      <div className="flex items-center justify-between text-[11px] text-zinc-500">
        <span>
          {stats.lines} line{stats.lines === 1 ? "" : "s"} • {stats.bytes} bytes
        </span>
        <span>Processed locally</span>
      </div>

      {tsOutput && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Generated TypeScript</span>
            <button
              onClick={() => copy(tsOutput)}
              className="text-[11px] text-zinc-600 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200"
            >
              Copy TS
            </button>
          </div>
          <pre className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300">
            {tsOutput}
          </pre>
        </div>
      )}
    </div>
  );
}