"use client";
import { useState } from "react";
import { Check, Copy } from "lucide-react";

function formatXml(xml: string): string {
  const tokens = xml.replace(/>\s*</g, "><").replace(/(>)(<)(\/*)/g, "$1\n$2$3").split("\n");
  let pad = 0;
  return tokens
    .map((node) => {
      let indent = 0;
      if (/^<\/\w/.test(node)) pad = Math.max(0, pad - 1);
      else if (/^<\w[^>]*[^/]>.*$/.test(node) && !/<\/[^>]+>$/.test(node)) indent = 1;
      const line = "  ".repeat(pad) + node;
      pad += indent;
      return line;
    })
    .join("\n");
}

export default function XmlFormatter() {
  const [xml, setXml] = useState("<root><item id='1'><name>Toolr</name><local>true</local></item></root>");
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(xml);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setXml(formatXml(xml))} className="rounded-lg bg-zinc-900 px-3.5 py-1.5 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-950">Prettify XML</button>
        <button onClick={() => setXml(xml.replace(/>\s+</g, "><").trim())} className="rounded-lg border border-zinc-200 bg-white px-3.5 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">Minify</button>
        <button onClick={copy} className="ml-auto inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">{copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
      </div>
      <textarea value={xml} onChange={(e) => setXml(e.target.value)} spellCheck={false} className="h-72 w-full rounded-xl border border-zinc-200 bg-white p-4 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
    </div>
  );
}
