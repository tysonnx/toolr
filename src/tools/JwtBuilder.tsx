"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

function b64url(bytes: Uint8Array): string {
  let bin = "";
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export default function JwtBuilder() {
  const [payload, setPayload] = useState('{\n  "sub": "user_123",\n  "name": "Toolr Dev",\n  "role": "admin"\n}');
  const [secret, setSecret] = useState("super-secret-local-key");
  const [token, setToken] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const sign = async () => {
    setError(null);
    try {
      const parsed = JSON.parse(payload);
      const enc = new TextEncoder();
      const headerPart = b64url(enc.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
      const payloadPart = b64url(enc.encode(JSON.stringify(parsed)));
      const signingInput = `${headerPart}.${payloadPart}`;
      const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
      const sig = new Uint8Array(await crypto.subtle.sign("HMAC", key, enc.encode(signingInput)));
      setToken(`${signingInput}.${b64url(sig)}`);
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(token);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-2">
        <label className="space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
          JSON Payload
          <textarea value={payload} onChange={(e) => setPayload(e.target.value)} spellCheck={false} className="h-44 w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 font-mono text-xs text-zinc-900 dark:text-zinc-100" />
        </label>
        <div className="space-y-3">
          <label className="block space-y-1 text-xs text-zinc-600 dark:text-zinc-400">
            HS256 Secret Key (stays local)
            <input value={secret} onChange={(e) => setSecret(e.target.value)} className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 font-mono text-xs text-zinc-900 dark:text-zinc-100" />
          </label>
          <button onClick={sign} className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-5 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">Sign Local HS256 JWT</button>
          {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}
        </div>
      </div>
      {token && (
        <div className="space-y-2 rounded-2xl border border-emerald-500/30 bg-white dark:bg-zinc-950 p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">Signed Token</span>
            <button onClick={copy} className="inline-flex items-center gap-1 text-xs text-zinc-700 dark:text-zinc-300">{copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy</button>
          </div>
          <p className="font-mono text-xs text-emerald-700 dark:text-emerald-300 break-all">{token}</p>
        </div>
      )}
    </div>
  );
}
