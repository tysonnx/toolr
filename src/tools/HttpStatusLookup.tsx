"use client";
import { useState } from "react";

const CODES: [number, string, string][] = [
  [200, "OK", "Standard response for successful HTTP requests."],
  [201, "Created", "Request succeeded and created a new resource."],
  [204, "No Content", "Succeeded with no response body returned."],
  [301, "Moved Permanently", "Resource permanently moved to a new URL."],
  [302, "Found", "Temporary redirect to a different URL."],
  [304, "Not Modified", "Cached version is still valid."],
  [400, "Bad Request", "Malformed syntax or invalid request parameters."],
  [401, "Unauthorized", "Authentication is required and missing or invalid."],
  [403, "Forbidden", "Authenticated, but lacks permission to access resource."],
  [404, "Not Found", "Requested resource could not be found."],
  [405, "Method Not Allowed", "HTTP method not supported for this endpoint."],
  [409, "Conflict", "Request conflicts with current resource state."],
  [413, "Payload Too Large", "Request body exceeds server size limits."],
  [422, "Unprocessable Entity", "Valid syntax but semantic validation errors."],
  [429, "Too Many Requests", "Rate limit exceeded; retry later."],
  [500, "Internal Server Error", "Unexpected server-side error occurred."],
  [502, "Bad Gateway", "Invalid response from upstream server."],
  [503, "Service Unavailable", "Server temporarily overloaded or in maintenance."],
  [504, "Gateway Timeout", "Upstream server did not respond in time."],
];

export default function HttpStatusLookup() {
  const [query, setQuery] = useState("");
  const filtered = CODES.filter(([c, t, d]) => `${c} ${t} ${d}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-4">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search code or meaning (e.g. 429, timeout, cache)..." className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 py-2.5 text-sm text-zinc-900 dark:text-zinc-100" />
      <div className="grid gap-2 sm:grid-cols-2">
        {filtered.map(([code, title, desc]) => (
          <div key={code} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3.5">
            <div className="flex items-center gap-2">
              <span className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${code >= 500 ? "bg-red-500/20 text-red-700 dark:text-red-300" : code >= 400 ? "bg-amber-500/20 text-amber-700 dark:text-amber-300" : code >= 300 ? "bg-blue-500/20 text-blue-300" : "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"}`}>{code}</span>
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{title}</span>
            </div>
            <p className="mt-1.5 text-xs text-zinc-600 dark:text-zinc-400">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
