"use client";
import { useMemo, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CodeMinifier() {
  const [lang, setLang] = useState<"css" | "js" | "html">("css");
  const [code, setCode] = useState(`.card {\n  /* dark card */\n  background: #09090b;\n  border: 1px solid #27272a;\n  padding: 16px;\n}`);
  const [copied, setCopied] = useState(false);

  const minified = useMemo(() => {
    if (lang === "css") {
      return code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{:;,}])\s*/g, "$1").replace(/;}/g, "}").trim();
    }
    if (lang === "html") {
      return code.replace(/<!--[\s\S]*?-->/g, "").replace(/>\s+</g, "><").replace(/\s{2,}/g, " ").trim();
    }
    return code
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/(^|\s)\/\/.*$/gm, "")
      .replace(/\s+/g, " ")
      .replace(/\s*([=+\-*/{}();,:])\s*/g, "$1")
      .trim();
  }, [code, lang]);

  const orig = new Blob([code]).size;
  const next = new Blob([minified]).size;
  const pct = orig > 0 ? Math.max(0, Math.round(((orig - next) / orig) * 100)) : 0;

  const copy = async () => {
    await navigator.clipboard.writeText(minified);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(["html", "css", "js"] as const).map((l) => (
          <button key={l} onClick={() => setLang(l)} className={`rounded-lg px-4 py-1.5 text-xs uppercase ${lang === l ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300"}`}>{l}</button>
        ))}
        <span className="ml-auto font-mono text-xs text-emerald-600 dark:text-emerald-400">{orig}B → {next}B (-{pct}%)</span>
        <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <textarea value={code} onChange={(e) => setCode(e.target.value)} spellCheck={false} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200" />
        <textarea readOnly value={minified} className="h-64 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300" />
      </div>
    </div>
  );
}
