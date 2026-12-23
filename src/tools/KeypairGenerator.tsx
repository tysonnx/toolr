"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

function toPem(buf: ArrayBuffer, label: string) {
  const bytes = new Uint8Array(buf);
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  const b64 = btoa(bin).match(/.{1,64}/g)?.join("\n") || "";
  return `-----BEGIN ${label}-----\n${b64}\n-----END ${label}-----`;
}

export default function KeypairGenerator() {
  const [algo, setAlgo] = useState<"ECDSA" | "RSA">("ECDSA");
  const [pub, setPub] = useState("");
  const [priv, setPriv] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const generate = async () => {
    setBusy(true);
    try {
      const pair =
        algo === "ECDSA"
          ? await crypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"])
          : await crypto.subtle.generateKey(
              { name: "RSA-PSS", modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: "SHA-256" },
              true,
              ["sign", "verify"]
            );
      setPub(toPem(await crypto.subtle.exportKey("spki", pair.publicKey), "PUBLIC KEY"));
      setPriv(toPem(await crypto.subtle.exportKey("pkcs8", pair.privateKey), "PRIVATE KEY"));
    } finally {
      setBusy(false);
    }
  };

  const copy = async (text: string, k: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(k);
    setTimeout(() => setCopied(null), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
        <select value={algo} onChange={(e) => setAlgo(e.target.value as typeof algo)} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100">
          <option value="ECDSA">ECDSA (P-256)</option>
          <option value="RSA">RSA-PSS (2048-bit)</option>
        </select>
        <button onClick={generate} disabled={busy} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
          {busy ? "Generating..." : "Generate Keypair (Web Crypto)"}
        </button>
      </div>
      {pub && (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs"><span className="text-emerald-600 dark:text-emerald-400">Public Key (SPKI)</span><button onClick={() => copy(pub, "pub")} className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300">{copied === "pub" ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button></div>
            <textarea readOnly value={pub} className="h-56 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-[10px] text-emerald-700 dark:text-emerald-300" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs"><span className="text-amber-700 dark:text-amber-300">Private Key (PKCS8)</span><button onClick={() => copy(priv, "priv")} className="inline-flex items-center gap-1 text-zinc-700 dark:text-zinc-300">{copied === "priv" ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button></div>
            <textarea readOnly value={priv} className="h-56 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-[10px] text-zinc-700 dark:text-zinc-300" />
          </div>
        </div>
      )}
    </div>
  );
}
