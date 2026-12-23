"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowUpRight,
  Eye,
  EyeOff,
  Loader2,
  SendHorizontal,
  Settings2,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { CATEGORY_ACCENTS, CATEGORY_LABELS } from "@/lib/categoryMeta";
import { renderToolIcon } from "@/lib/toolIcons";
import {
  PROVIDER_PRESETS,
  askZaira,
  detectChromeAiStatus,
  formatLocalReply,
  getEngineBadgeLabel,
  isByokConfigured,
  loadZairaConfig,
  matchTools,
  saveZairaConfig,
  type ChromeAiStatus,
  type ZairaConfig,
  type ZairaMessage,
  type ZairaMode,
  type ZairaProviderPreset,
} from "@/lib/zaira";

const STARTER_PROMPTS = [
  "Compress my resume PDF under 200 KB",
  "Remove background from a photo",
  "Calculate loan EMI and total interest",
  "Format and validate JSON data",
  "Merge multiple PDF files into one",
];

function createMessageId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function makeMessage(
  role: "user" | "assistant",
  content: string,
  extra?: Pick<ZairaMessage, "engineLabel" | "tools">
): ZairaMessage {
  return {
    id: createMessageId(),
    role,
    content,
    timestamp: Date.now(),
    ...extra,
  };
}

function renderMessageText(content: string, onNavigate: () => void) {
  const tokens = content.split(/(\[[^\]]+\]\(\/tools\/[a-z0-9-]+\)|\*\*[^*]+\*\*)/g);
  return tokens.map((part, i) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\((\/tools\/[a-z0-9-]+)\)$/);
    if (linkMatch) {
      return (
        <Link
          key={i}
          href={linkMatch[2]}
          onClick={onNavigate}
          className="font-medium text-emerald-700 underline decoration-emerald-500/40 underline-offset-2 transition hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          {linkMatch[1]}
        </Link>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-zinc-900 dark:text-zinc-100">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function ZairaDrawer() {
  const [open, setOpen] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const [config, setConfig] = useState<ZairaConfig>(() => loadZairaConfig());
  const [chromeStatus, setChromeStatus] = useState<ChromeAiStatus>("unavailable");
  const [messages, setMessages] = useState<ZairaMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const endRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    let active = true;
    detectChromeAiStatus().then((status) => {
      if (active) setChromeStatus(status);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onToggle = () => setOpen((v) => !v);
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("toolr:open-zaira", onOpen);
    window.addEventListener("toolr:toggle-zaira", onToggle);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("toolr:open-zaira", onOpen);
      window.removeEventListener("toolr:toggle-zaira", onToggle);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: "auto" });
    }
  }, [messages, loading, open]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [input]);

  const updateConfig = (patch: Partial<ZairaConfig>) => {
    setConfig((prev) => {
      const next = { ...prev, ...patch };
      saveZairaConfig(next);
      return next;
    });
  };

  const applyPreset = (preset: Exclude<ZairaProviderPreset, "custom">) => {
    const info = PROVIDER_PRESETS[preset];
    updateConfig({
      preset,
      baseUrl: info.baseUrl,
      model: info.model,
    });
  };

  const sendMessage = async (raw?: string) => {
    const text = (raw ?? input).trim();
    if (!text || loading) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setError(null);
    setInput("");

    const userMsg = makeMessage("user", text);
    const instantTools = matchTools(text, 5);
    const willStayLocal =
      config.mode === "local" ||
      (config.mode === "auto" && chromeStatus !== "ready" && !isByokConfigured(config));

    if (willStayLocal) {
      const assistantMsg = makeMessage("assistant", formatLocalReply(text, instantTools), {
        engineLabel: config.mode === "local" ? "Local" : "Auto · Local",
        tools: instantTools,
      });
      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      return;
    }

    const placeholderMsg = makeMessage("assistant", "", {
      engineLabel: getEngineBadgeLabel(config, chromeStatus),
      tools: instantTools,
    });
    const nextHistory = [...messages, userMsg];
    setMessages([...nextHistory, placeholderMsg]);
    setLoading(true);

    try {
      const reply = await askZaira(text, nextHistory, config, chromeStatus, {
        signal: controller.signal,
        onToken: (partial) => {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === placeholderMsg.id ? { ...m, content: partial } : m
            )
          );
        },
      });
      setMessages((prev) =>
        prev.map((m) =>
          m.id === placeholderMsg.id
            ? {
                ...m,
                content: reply.content,
                engineLabel: reply.engineLabel,
                tools: reply.tools,
              }
            : m
        )
      );
    } catch (err) {
      setMessages((prev) => prev.filter((m) => m.id !== placeholderMsg.id || m.content.length > 0));
      if (!controller.signal.aborted) {
        setError(err instanceof Error ? err.message : "Unable to generate a response.");
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null;
      setLoading(false);
    }
  };

  const badgeLabel = getEngineBadgeLabel(config, chromeStatus);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Toggle Zaira assistant"
        className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-40 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/95 px-4 py-2.5 text-sm font-medium text-zinc-900 shadow-lg shadow-zinc-900/10 backdrop-blur-md transition hover:border-emerald-500/60 hover:shadow-emerald-500/10 sm:right-5 dark:border-white/[0.12] dark:bg-[#131317]/95 dark:text-zinc-100 dark:shadow-black/50 dark:hover:border-emerald-500/50"
      >
        <Sparkles className="h-4 w-4 text-emerald-500" />
        <span>Zaira</span>
        <kbd className="hidden rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-xs text-zinc-500 sm:inline-block dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-zinc-400">
          Ctrl J
        </kbd>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-zinc-950/35 backdrop-blur-xs dark:bg-black/60"
          onClick={() => setOpen(false)}
        >
          <aside
            role="dialog"
            aria-label="Zaira AI assistant"
            onClick={(e) => e.stopPropagation()}
            className="flex h-dvh w-full max-w-md flex-col border-l border-zinc-200 bg-[#fafafa] shadow-2xl dark:border-white/[0.08] dark:bg-[#0b0b0e]"
          >
            <div className="flex items-center justify-between gap-2 border-b border-zinc-200 bg-white px-4 py-3.5 dark:border-white/[0.08] dark:bg-[#131317]">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-base font-semibold leading-tight text-zinc-900 dark:text-zinc-100">
                    Zaira
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    {badgeLabel}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowSettings((v) => !v)}
                  title="Zaira settings"
                  aria-label="Toggle Zaira settings"
                  className={`rounded-lg p-2 transition ${
                    showSettings
                      ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400"
                      : "text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
                  }`}
                >
                  <Settings2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    abortRef.current?.abort();
                    setLoading(false);
                    setMessages([]);
                    setError(null);
                  }}
                  title="Clear conversation"
                  aria-label="Clear conversation"
                  className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  title="Close Zaira"
                  aria-label="Close Zaira"
                  className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {showSettings && (
              <div className="max-h-[55%] space-y-4 overflow-y-auto border-b border-zinc-200 bg-white px-4 py-4 text-xs dark:border-white/[0.08] dark:bg-[#131317]">
                <div className="space-y-1.5">
                  <label className="font-medium text-zinc-700 dark:text-zinc-300">
                    Mode
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: "auto", label: "Auto" },
                        { id: "local", label: "Local" },
                        { id: "chrome", label: "Chrome AI" },
                        { id: "byok", label: "BYOK" },
                      ] as Array<{ id: ZairaMode; label: string }>
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => updateConfig({ mode: m.id })}
                        className={`rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                          config.mode === m.id
                            ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:text-zinc-400 dark:hover:border-white/[0.16]"
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-white/[0.08] dark:bg-[#0b0b0e]">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    Chrome On-Device AI
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-medium capitalize ${
                      chromeStatus === "ready"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : chromeStatus === "downloadable"
                          ? "text-amber-600 dark:text-amber-400"
                          : "text-zinc-500 dark:text-zinc-400"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        chromeStatus === "ready"
                          ? "bg-emerald-500"
                          : chromeStatus === "downloadable"
                            ? "bg-amber-500"
                            : "bg-zinc-400"
                      }`}
                    />
                    {chromeStatus}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="block font-medium text-zinc-700 dark:text-zinc-300">
                    Provider
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      Object.keys(PROVIDER_PRESETS) as Array<
                        Exclude<ZairaProviderPreset, "custom">
                      >
                    ).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => applyPreset(key)}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                          config.preset === key
                            ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:border-emerald-500/60 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : "border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:text-zinc-400"
                        }`}
                      >
                        {PROVIDER_PRESETS[key].label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-500 dark:text-zinc-400">
                      Base URL
                    </label>
                    <input
                      value={config.baseUrl}
                      onChange={(e) =>
                        updateConfig({ baseUrl: e.target.value, preset: "custom" })
                      }
                      placeholder="https://api.groq.com/openai/v1"
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 outline-none focus:border-emerald-500 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:text-zinc-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-500 dark:text-zinc-400">
                      Model
                    </label>
                    <input
                      value={config.model}
                      onChange={(e) => updateConfig({ model: e.target.value })}
                      placeholder="gemini-2.5-flash"
                      className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 outline-none focus:border-emerald-500 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:text-zinc-100"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-zinc-500 dark:text-zinc-400">
                      API key
                    </label>
                    <div className="relative">
                      <input
                        type={showKey ? "text" : "password"}
                        value={config.apiKey}
                        onChange={(e) => updateConfig({ apiKey: e.target.value })}
                        placeholder="Optional for Ollama"
                        className="w-full rounded-lg border border-zinc-200 bg-zinc-50 py-2 pl-3 pr-9 font-mono text-xs text-zinc-900 outline-none focus:border-emerald-500 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:text-zinc-100"
                      />
                      <button
                        type="button"
                        onClick={() => setShowKey((v) => !v)}
                        aria-label={showKey ? "Hide API key" : "Show API key"}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                      >
                        {showKey ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <p className="rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs leading-relaxed text-zinc-500 dark:border-white/[0.06] dark:bg-[#0b0b0e] dark:text-zinc-400">
                  Keys stay in <code className="font-mono">localStorage</code>. Requests go directly to the selected provider.
                </p>
              </div>
            )}

            <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
              {messages.length === 0 ? (
                <div className="flex h-full flex-col justify-center space-y-5 py-6">
                  <div className="space-y-1.5 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                      Zaira
                    </h3>
                    <p className="mx-auto max-w-xs text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                      Find a tool or ask about your task.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="px-1 text-xs font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      Examples
                    </p>
                    {STARTER_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-white px-3.5 py-2.5 text-left text-xs text-zinc-700 transition hover:border-emerald-400/70 hover:text-zinc-900 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-300 dark:hover:border-emerald-500/45 dark:hover:text-zinc-100"
                      >
                        <span>{prompt}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <>
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`space-y-2 ${
                        msg.role === "user" ? "flex flex-col items-end" : ""
                      }`}
                    >
                      {msg.content && (
                        <div
                          className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                            msg.role === "user"
                              ? "bg-emerald-600 text-white dark:bg-emerald-500 dark:text-zinc-950"
                              : "border border-zinc-200 bg-white text-zinc-700 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-300"
                          }`}
                        >
                          {msg.role === "assistant"
                            ? renderMessageText(msg.content, () => setOpen(false))
                            : msg.content}
                        </div>
                      )}

                      {msg.role === "assistant" && msg.engineLabel && (
                        <p className="px-1 text-xs text-zinc-500 dark:text-zinc-400">
                          {msg.engineLabel}
                        </p>
                      )}

                      {msg.role === "assistant" &&
                        msg.tools &&
                        msg.tools.length > 0 && (
                          <div className="space-y-1.5 pt-0.5">
                            {msg.tools.map((tool) => {
                              const accent = CATEGORY_ACCENTS[tool.category];
                              return (
                                <Link
                                  key={tool.slug}
                                  href={`/tools/${tool.slug}`}
                                  onClick={() => setOpen(false)}
                                  className={`flex items-center gap-3 rounded-xl border border-zinc-200 bg-white p-2.5 no-underline transition ${accent.hoverBorder} dark:border-white/[0.08] dark:bg-[#131317]`}
                                >
                                  <span
                                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${accent.badge}`}
                                  >
                                    {renderToolIcon(tool, "h-4 w-4")}
                                  </span>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-1.5">
                                      <p className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                        {tool.name}
                                      </p>
                                      <span className="hidden shrink-0 text-xs text-zinc-400 sm:inline">
                                        {CATEGORY_LABELS[tool.category]}
                                      </span>
                                    </div>
                                    <p className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                                      {tool.description}
                                    </p>
                                  </div>
                                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                                </Link>
                              );
                            })}
                          </div>
                        )}
                    </div>
                  ))}

                  {loading && (
                    <div className="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-xs text-zinc-500 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-400">
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-500" />
                      Thinking...
                    </div>
                  )}

                  {error && (
                    <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div ref={endRef} />
                </>
              )}
            </div>

            <div className="border-t border-zinc-200 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] dark:border-white/[0.08] dark:bg-[#131317]">
              <div className="flex items-end gap-2 rounded-xl border border-zinc-200 bg-zinc-50 p-2 focus-within:border-emerald-500 dark:border-white/[0.08] dark:bg-[#0b0b0e] dark:focus-within:border-emerald-500/60">
                <textarea
                  ref={textareaRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendMessage();
                    }
                  }}
                  placeholder="Ask Zaira..."
                  className="max-h-36 flex-1 resize-none bg-transparent px-1.5 py-1 text-sm text-zinc-900 placeholder-zinc-400 outline-none dark:text-zinc-100 dark:placeholder-zinc-500"
                />
                <button
                  type="button"
                  disabled={!input.trim() || loading}
                  onClick={() => sendMessage()}
                  aria-label="Send message"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400"
                >
                  <SendHorizontal className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 px-1 text-xs text-zinc-500 dark:text-zinc-400">
                Enter to send · Shift+Enter newline · Ctrl+J toggle
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
