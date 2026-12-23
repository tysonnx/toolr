"use client";

import { useMemo, useState } from "react";
import { Check, ClipboardPaste, Copy, Pin, Plus, Search, Trash2 } from "lucide-react";

interface ClipItem {
  id: string;
  text: string;
  pinned: boolean;
  createdAt: number;
}

const STORAGE_KEY = "toolr:clipboard-history:v1";

function loadHistory(): ClipItem[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(items: ClipItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, 200)));
  } catch {
  }
}

function makeClip(text: string): ClipItem {
  const id =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  return { id, text, pinned: false, createdAt: Date.now() };
}

export default function ClipboardHistory() {
  const [items, setItems] = useState<ClipItem[]>(() => loadHistory());
  const [draft, setDraft] = useState("");
  const [query, setQuery] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [status, setStatus] = useState("");

  const persist = (next: ClipItem[]) => {
    setItems(next);
    saveHistory(next);
  };

  const addText = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    const deduped = items.filter((i) => i.text !== trimmed);
    const existing = items.find((i) => i.text === trimmed);
    const clip = existing ? { ...existing, createdAt: Date.now() } : makeClip(trimmed);
    persist([clip, ...deduped]);
    setDraft("");
    setStatus("");
  };

  const pasteFromClipboard = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (!text.trim()) {
        setStatus("Clipboard is empty.");
        return;
      }
      addText(text);
    } catch {
      setStatus("Clipboard read permission denied. Paste manually into the box below.");
    }
  };

  const copyItem = async (item: ClipItem) => {
    try {
      await navigator.clipboard.writeText(item.text);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((id) => (id === item.id ? null : id)), 1500);
    } catch {
      setStatus("Could not copy automatically.");
    }
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = q ? items.filter((i) => i.text.toLowerCase().includes(q)) : items;
    return [...list].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.createdAt - a.createdAt);
  }, [items, query]);

  return (
    <div className="space-y-5">
      <div className="space-y-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-4 dark:border-white/[0.08] dark:bg-[#18181b]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-stone-600 dark:text-zinc-400">
            Stored strictly in <code className="font-mono">localStorage</code> on this device.
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={pasteFromClipboard}
              className="inline-flex items-center gap-1.5 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-medium text-stone-50 transition hover:bg-stone-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
            >
              <ClipboardPaste className="h-3.5 w-3.5" /> Read Clipboard
            </button>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => persist(items.filter((i) => i.pinned))}
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
            >
              Clear Unpinned
            </button>
            <button
              type="button"
              disabled={items.length === 0}
              onClick={() => persist([])}
              className="rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 disabled:opacity-40 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-300"
            >
              Clear All
            </button>
          </div>
        </div>

        <div className="flex gap-2">
          <textarea
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Paste or type text to save in history..."
            className="flex-1 resize-none rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-sm text-stone-900 outline-none focus:border-stone-500 dark:border-white/[0.08] dark:bg-[#111113] dark:text-zinc-100 dark:focus:border-white/[0.25]"
          />
          <button
            type="button"
            disabled={!draft.trim()}
            onClick={() => addText(draft)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 text-xs font-medium text-stone-800 transition hover:border-stone-500 disabled:opacity-40 dark:border-white/[0.12] dark:bg-[#111113] dark:text-zinc-200"
          >
            <Plus className="h-4 w-4" /> Save
          </button>
        </div>

        {status && <p className="text-xs text-stone-500 dark:text-zinc-400">{status}</p>}
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400 dark:text-zinc-500" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search saved clips..."
          className="h-11 w-full rounded-xl border border-stone-200 bg-[#fafaf8] pl-10 pr-4 text-sm text-stone-900 outline-none focus:border-stone-500 dark:border-white/[0.08] dark:bg-[#18181b] dark:text-zinc-100 dark:focus:border-white/[0.25]"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-500 dark:border-white/[0.12] dark:text-zinc-400">
          {items.length === 0 ? "No saved clipboard items yet." : "No clips match your search."}
        </div>
      ) : (
        <div className="space-y-2.5">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-3 rounded-2xl border border-stone-200 bg-[#fafaf8] p-3.5 dark:border-white/[0.08] dark:bg-[#18181b]"
            >
              <pre className="min-w-0 flex-1 overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-stone-800 dark:text-zinc-200">
                {item.text}
              </pre>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    persist(items.map((i) => (i.id === item.id ? { ...i, pinned: !i.pinned } : i)))
                  }
                  aria-label={item.pinned ? "Unpin clip" : "Pin clip"}
                  className={`rounded-lg p-2 transition ${
                    item.pinned
                      ? "bg-stone-900 text-stone-50 dark:bg-zinc-100 dark:text-zinc-950"
                      : "text-stone-500 hover:bg-stone-200/70 dark:text-zinc-400 dark:hover:bg-white/[0.08]"
                  }`}
                >
                  <Pin className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => copyItem(item)}
                  aria-label="Copy clip"
                  className="rounded-lg p-2 text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100"
                >
                  {copiedId === item.id ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => persist(items.filter((i) => i.id !== item.id))}
                  aria-label="Delete clip"
                  className="rounded-lg p-2 text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-900 dark:text-zinc-400 dark:hover:bg-white/[0.08] dark:hover:text-zinc-100"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
