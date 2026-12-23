"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Clipboard } from "lucide-react";

export default function GlobalPaste() {
  const router = useRouter();
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const items = e.clipboardData?.items;
      if (!items) return;

      for (const item of items) {
        if (item.type.startsWith("image/")) {
          setNotice("Opening Image Converter");
          router.push("/tools/image-converter");
          return;
        }
      }

      const text = e.clipboardData?.getData("text/plain")?.trim();
      if (!text) return;

      if (text.startsWith("{") || text.startsWith("[")) {
        try {
          JSON.parse(text);
          sessionStorage.setItem("toolr:clipboard", text);
          setNotice("Opening JSON Formatter");
          router.push("/tools/json-formatter");
          return;
        } catch {
          return;
        }
      }

      if (/^https?:\/\//i.test(text)) {
        sessionStorage.setItem("toolr:clipboard", text);
        setNotice("Opening QR Generator");
        router.push("/tools/qr-generator");
      }
    };

    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [router]);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 3500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  if (!notice) return null;

  return (
    <div className="fixed bottom-[max(5rem,calc(env(safe-area-inset-bottom)+4.5rem))] right-4 z-50 flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] shadow-lg sm:right-5 dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#F3F5F8]">
      <Clipboard className="h-3.5 w-3.5 text-[#4F46E5] dark:text-[#818CF8]" />
      {notice}
    </div>
  );
}
