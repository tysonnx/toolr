"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function HmacGenerator() {
  const [message, setMessage] = useState("hello-toolr");
  const [secret, setSecret] = useState("my-webhook-secret");
  const [algo, setAlgo] = useState<"SHA-256" | "SHA-384" | "SHA-512">("SHA-256");
  const [digest, setDigest] = useState("");
  const [copied, setCopied] = useState(false);

  const compute = async () => {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: algo }, false, ["sign"]);
    const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
    setDigest(Array.from(sig, (b) => b.toString(16).padStart(2, "0")).join(""));
  };

  const copy = async () => {
    await navigator.clipboard.writeText(digest);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Secret Key<input value={secret} onChange={(e) => setSecret(e.target.value)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-900 dark:text-zinc-100" /></label>
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">Algorithm<select value={algo} onChange={(e) => setAlgo(e.target.value as typeof algo)} className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100"><option value="SHA-256">HMAC-SHA256</option><option value="SHA-384">HMAC-SHA384</option><option value="SHA-512">HMAC-SHA512</option></select></label>
      </div>
      <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="h-28 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-xs text-zinc-900 dark:text-zinc-100" />
      <button onClick={compute} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">Compute HMAC</button>
      {digest && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-emerald-500/30 bg-white dark:bg-zinc-950 p-4">
          <code className="font-mono text-xs text-emerald-700 dark:text-emerald-300 break-all">{digest}</code>
          <button onClick={copy} className="shrink-0 text-xs text-zinc-700 dark:text-zinc-300">{copied ? <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-4 w-4" />}</button>
        </div>
      )}
    </div>
  );
}
