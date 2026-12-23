"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download } from "lucide-react";
import { consumePipeline } from "@/lib/pipeline";

const DEFAULT_URL = "https://toolr.pages.dev";

export default function QrGenerator() {
  const [text, setText] = useState(() => {
    if (typeof window === "undefined") return DEFAULT_URL;
    return consumePipeline("url")?.value || DEFAULT_URL;
  });
  const [dataUrl, setDataUrl] = useState("");

  useEffect(() => {
    if (!text.trim()) return;
    QRCode.toDataURL(text, { width: 320, margin: 2 }).then(setDataUrl).catch(() => {});
  }, [text]);

  return (
    <div className="grid gap-6 md:grid-cols-2 items-center">
      <div className="space-y-4">
        <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">Text or URL</label>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="https://example.com"
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
        />
        {dataUrl && (
          <a
            href={dataUrl}
            download="toolr-qr.png"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 dark:bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
          >
            <Download className="h-4 w-4" /> Download PNG
          </a>
        )}
      </div>
      <div className="flex items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-8">
        {dataUrl ? (
          <img src={dataUrl} alt="QR Code" className="h-56 w-56 rounded-xl bg-white p-2" />
        ) : (
          <p className="text-xs text-zinc-500">Enter text to generate QR</p>
        )}
      </div>
    </div>
  );
}