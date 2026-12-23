"use client";
import { useState } from "react";
import { Copy, Check, Shield, RefreshCw, KeyRound } from "lucide-react";

type Algo = "SHA-256" | "SHA-512" | "SHA-384" | "SHA-1";

async function digestText(text: string, algo: Algo): Promise<string> {
  const data = new TextEncoder().encode(text);
  const hashBuffer = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function generateSecurePassword(length: number): string {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()-_=+[]{}";
  const random = new Uint32Array(length);
  crypto.getRandomValues(random);
  return Array.from(random, (n) => charset[n % charset.length]).join("");
}

function decodeJwtPart(part: string): string {
  const base64 = part.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
  return JSON.stringify(JSON.parse(atob(padded)), null, 2);
}

export default function CryptoToolkit() {
  const [tab, setTab] = useState<"hash" | "password" | "jwt">("hash");
  const [text, setText] = useState("toolr-local-first");
  const [algo, setAlgo] = useState<Algo>("SHA-256");
  const [hash, setHash] = useState("");
  const [pwLen, setPwLen] = useState(24);
  const [password, setPassword] = useState(() =>
    typeof window !== "undefined" ? generateSecurePassword(24) : ""
  );
  const [jwt, setJwt] = useState("");
  const [jwtError, setJwtError] = useState<string | null>(null);
  const [jwtDecoded, setJwtDecoded] = useState<{ header: string; payload: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const runHash = async () => {
    const out = await digestText(text, algo);
    setHash(out);
  };

  const runFileHash = async (file: File | undefined) => {
    if (!file) return;
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest(algo, buffer);
    const hex = Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    setHash(hex);
  };

  const parseJwt = (token: string) => {
    setJwt(token);
    setJwtError(null);
    const parts = token.trim().split(".");
    if (parts.length < 2) {
      setJwtDecoded(null);
      return;
    }
    try {
      setJwtDecoded({
        header: decodeJwtPart(parts[0]),
        payload: decodeJwtPart(parts[1]),
      });
    } catch {
      setJwtDecoded(null);
      setJwtError("Invalid Base64URL JWT segment.");
    }
  };

  const copy = async (value: string) => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["hash", "Web Crypto Hasher"],
            ["password", "CSPRNG Password"],
            ["jwt", "JWT Inspector"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              tab === id
                ? "bg-emerald-600 dark:bg-emerald-500 text-white dark:text-zinc-950"
                : "border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "hash" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={algo}
              onChange={(e) => setAlgo(e.target.value as Algo)}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500"
            >
              <option value="SHA-256">SHA-256</option>
              <option value="SHA-512">SHA-512</option>
              <option value="SHA-384">SHA-384</option>
              <option value="SHA-1">SHA-1 (Legacy)</option>
            </select>
            <button
              onClick={runHash}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3.5 py-2 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400"
            >
              <Shield className="h-3.5 w-3.5" /> Compute Hash
            </button>
            <label className="cursor-pointer rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-3.5 py-2 text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
              Hash a File
              <input
                type="file"
                className="hidden"
                onChange={(e) => runFileHash(e.target.files?.[0])}
              />
            </label>
          </div>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type text to hash..."
            className="h-28 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
          />
          {hash && (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3">
              <code className="break-all font-mono text-xs text-emerald-700 dark:text-emerald-300">{hash}</code>
              <button
                onClick={() => copy(hash)}
                className="shrink-0 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-800 dark:text-zinc-200"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>
          )}
        </div>
      )}

      {tab === "password" && (
        <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-5">
          <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <KeyRound className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> Length: {pwLen} chars
            </span>
            <span>Entropy via crypto.getRandomValues</span>
          </div>
          <input
            type="range"
            min="12"
            max="64"
            value={pwLen}
            onChange={(e) => {
              const len = Number(e.target.value);
              setPwLen(len);
              setPassword(generateSecurePassword(len));
            }}
            className="w-full accent-emerald-500"
          />
          <div className="flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3">
            <code className="flex-1 break-all font-mono text-sm text-emerald-700 dark:text-emerald-300">
              {password}
            </code>
            <button
              onClick={() => setPassword(generateSecurePassword(pwLen))}
              className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 p-2 text-zinc-700 dark:text-zinc-300 hover:text-emerald-600 dark:hover:text-emerald-400"
              title="Regenerate"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              onClick={() => copy(password)}
              className="rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3 py-2 text-xs font-semibold text-white dark:text-zinc-950"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
      )}

      {tab === "jwt" && (
        <div className="space-y-4">
          <textarea
            value={jwt}
            onChange={(e) => parseJwt(e.target.value)}
            placeholder="Paste a JWT token (header.payload.signature) — never leaves your browser..."
            className="h-24 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-800 dark:text-zinc-200 outline-none focus:border-emerald-500/60"
          />
          {jwtError && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
              {jwtError}
            </div>
          )}
          {jwtDecoded && (
            <div className="grid gap-4 md:grid-cols-2">
              <pre className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-zinc-700 dark:text-zinc-300">
                <div className="mb-2 text-[10px] font-sans uppercase tracking-wider text-zinc-500">Header</div>
                {jwtDecoded.header}
              </pre>
              <pre className="overflow-x-auto rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 font-mono text-xs text-emerald-700 dark:text-emerald-300">
                <div className="mb-2 text-[10px] font-sans uppercase tracking-wider text-zinc-500">Payload</div>
                {jwtDecoded.payload}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}