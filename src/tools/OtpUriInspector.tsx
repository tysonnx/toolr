"use client";
import { useMemo, useState } from "react";

export default function OtpUriInspector() {
  const [uri, setUri] = useState("otpauth://totp/Toolr:alex@example.com?secret=JBSWY3DPEHPK3PXP&issuer=Toolr&algorithm=SHA1&digits=6&period=30");

  const parsed = useMemo(() => {
    try {
      const u = new URL(uri.trim());
      if (u.protocol !== "otpauth:") return { err: "URI must start with otpauth://", rows: [] };
      const label = decodeURIComponent(u.pathname.replace(/^\/+/, ""));
      const rows: [string, string][] = [
        ["Type", u.hostname.toUpperCase()],
        ["Label", label],
        ["Issuer", u.searchParams.get("issuer") || "—"],
        ["Algorithm", u.searchParams.get("algorithm") || "SHA1"],
        ["Digits", u.searchParams.get("digits") || "6"],
        ["Period", `${u.searchParams.get("period") || "30"}s`],
        ["Secret Length", `${(u.searchParams.get("secret") || "").length} chars (masked)`],
      ];
      return { err: null, rows };
    } catch {
      return { err: "Invalid otpauth:// URI", rows: [] };
    }
  }, [uri]);

  return (
    <div className="space-y-4">
      <input value={uri} onChange={(e) => setUri(e.target.value)} className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-950" />
      {parsed.err ? (
        <p className="text-xs text-red-600 dark:text-red-400">{parsed.err}</p>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {parsed.rows.map(([k, v]) => (
            <div key={k} className="rounded-xl border border-zinc-200 bg-zinc-50 p-3.5 dark:border-zinc-800 dark:bg-zinc-900/50">
              <p className="text-[11px] text-zinc-500">{k}</p>
              <p className="mt-1 font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100 break-all">{v}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
