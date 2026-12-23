"use client";
import { useRef, useState } from "react";
import { Upload, Copy, Check } from "lucide-react";

export default function ImageToBase64() {
  const [dataUrl, setDataUrl] = useState("");
  const [meta, setMeta] = useState<{ name: string; size: number; type: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = (f: File | undefined) => {
    if (!f) return;
    setMeta({ name: f.name, size: f.size, type: f.type });
    const reader = new FileReader();
    reader.onload = () => setDataUrl(String(reader.result || ""));
    reader.readAsDataURL(f);
  };

  const copy = async (text: string, key: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="space-y-4">
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6 text-center hover:border-emerald-500/50"
      >
        <Upload className="mx-auto mb-2 h-6 w-6 text-emerald-600 dark:text-emerald-400" />
        <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200">{meta ? `${meta.name} (${(meta.size / 1024).toFixed(1)} KB)` : "Drop an image to convert to Base64"}</p>
        <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={(e) => load(e.target.files?.[0])} />
      </div>

      {dataUrl && (
        <>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => copy(dataUrl, "url")} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
              {copied === "url" ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy Data URL
            </button>
            <button onClick={() => copy(`<img src="${dataUrl}" alt="${meta?.name || "image"}" />`, "img")} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              {copied === "img" ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy &lt;img&gt;
            </button>
            <button onClick={() => copy(`background-image: url("${dataUrl}");`, "css")} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              {copied === "css" ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy CSS
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4">
              <img src={dataUrl} alt="Preview" className="max-h-48 object-contain" />
            </div>
            <textarea
              readOnly
              value={dataUrl}
              className="h-56 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-[11px] text-emerald-700 dark:text-emerald-300 md:col-span-2"
            />
          </div>
          <p className="text-[11px] text-zinc-500">Encoded length: {dataUrl.length.toLocaleString()} characters</p>
        </>
      )}
    </div>
  );
}
