import { TOOLS, type ToolItem } from "@/config/tools";
import { CATEGORY_LABELS } from "@/lib/categoryMeta";

export type ZairaMode = "auto" | "chrome" | "byok" | "local";
export type ZairaProviderPreset = "gemini" | "groq" | "openrouter" | "ollama" | "custom";
export type ChromeAiStatus = "ready" | "downloadable" | "unavailable";

export interface ZairaConfig {
  mode: ZairaMode;
  preset: ZairaProviderPreset;
  baseUrl: string;
  model: string;
  apiKey: string;
}

export interface ZairaMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  engineLabel?: string;
  tools?: ToolItem[];
  timestamp: number;
}

export interface ZairaResponse {
  content: string;
  engineLabel: string;
  tools: ToolItem[];
}

export interface ZairaAskOptions {
  signal?: AbortSignal;
  onToken?: (accumulatedText: string) => void;
}

export const ZAIRA_STORAGE_KEY = "toolr:zaira:config:v1";

export const PROVIDER_PRESETS: Record<
  Exclude<ZairaProviderPreset, "custom">,
  { label: string; baseUrl: string; model: string; requiresKey: boolean }
> = {
  gemini: {
    label: "Gemini",
    baseUrl: "https://generativelanguage.googleapis.com/v1beta",
    model: "gemini-2.5-flash",
    requiresKey: true,
  },
  groq: {
    label: "Groq",
    baseUrl: "https://api.groq.com/openai/v1",
    model: "llama-3.3-70b-versatile",
    requiresKey: true,
  },
  openrouter: {
    label: "OpenRouter",
    baseUrl: "https://openrouter.ai/api/v1",
    model: "meta-llama/llama-3.3-70b-instruct:free",
    requiresKey: true,
  },
  ollama: {
    label: "Ollama Local",
    baseUrl: "http://localhost:11434/v1",
    model: "llama3.2",
    requiresKey: false,
  },
};

export const DEFAULT_ZAIRA_CONFIG: ZairaConfig = {
  mode: "auto",
  preset: "gemini",
  baseUrl: PROVIDER_PRESETS.gemini.baseUrl,
  model: PROVIDER_PRESETS.gemini.model,
  apiKey: "",
};

const STOP_WORDS = new Set([
  "a", "an", "the", "to", "of", "in", "on", "for", "with", "and", "or", "is",
  "are", "be", "me", "my", "i", "we", "you", "can", "how", "do", "does", "want",
  "need", "help", "best", "tool", "tools", "make", "create", "get", "from",
  "into", "that", "this", "it", "please", "find", "some", "any", "use",
]);

const CONVERSATIONAL_RE =
  /\b(why|explain|write|draft|rewrite|fix|debug|summarize|difference|compare|versus|vs|what is|how do|how to|code|script|formula|regex for|example)\b/i;

const SYNONYM_MAP: Record<string, string[]> = {
  shrink: ["compress", "reduce", "size"],
  reduce: ["compress", "shrink", "size"],
  smaller: ["compress", "shrink", "resize"],
  kb: ["compress", "size", "pdf"],
  mb: ["compress", "size", "pdf"],
  cv: ["resume", "ats", "cover"],
  job: ["resume", "ats", "career", "interview"],
  hiring: ["resume", "ats", "cover"],
  pic: ["image", "photo", "picture"],
  picture: ["image", "photo"],
  photo: ["image", "picture"],
  img: ["image", "photo"],
  bg: ["background", "remove", "transparent"],
  background: ["background", "remover", "transparent"],
  combine: ["merge", "join"],
  join: ["merge", "combine"],
  concat: ["merge", "combine"],
  cut: ["trim", "split", "crop"],
  trim: ["cut", "crop", "split"],
  emi: ["loan", "mortgage", "interest"],
  mortgage: ["loan", "emi", "interest"],
  salary: ["hourly", "wage", "pay", "freelance"],
  sound: ["audio", "voice", "mp3", "wav"],
  song: ["audio", "music", "mp3"],
  voice: ["audio", "mic", "speech", "record"],
  movie: ["video", "mp4", "clip"],
  clip: ["video", "mp4", "trim"],
  film: ["video", "mp4"],
  subtitle: ["srt", "vtt", "caption"],
  zip: ["archive", "compress", "file"],
  archive: ["zip", "compress", "file"],
  lock: ["protect", "encrypt", "password"],
  unlock: ["decrypt", "remove", "password"],
  secret: ["encrypt", "password", "hash", "crypto"],
  format: ["prettify", "beautify", "lint"],
  prettify: ["format", "beautify"],
  diff: ["compare", "difference"],
  compare: ["diff", "slider"],
  qr: ["qrcode", "barcode", "link"],
  doc: ["pdf", "document", "text"],
  document: ["pdf", "resume", "text"],
};

interface IndexedTool {
  tool: ToolItem;
  slug: string;
  name: string;
  desc: string;
  cat: string;
  catLabel: string;
  kwText: string;
  boost: number;
}

const INDEXED_TOOLS: IndexedTool[] = TOOLS.map((tool) => ({
  tool,
  slug: tool.slug.toLowerCase(),
  name: tool.name.toLowerCase(),
  desc: tool.description.toLowerCase(),
  cat: tool.category.toLowerCase(),
  catLabel: CATEGORY_LABELS[tool.category].toLowerCase(),
  kwText: tool.keywords.join(" ").toLowerCase(),
  boost: (tool.popular ? 1.5 : 0) + (tool.status === "ready" ? 0.8 : 0),
}));

interface PromptLanguageModelSession {
  prompt: (input: string, options?: { signal?: AbortSignal }) => Promise<string>;
  promptStreaming?: (input: string, options?: { signal?: AbortSignal }) => AsyncIterable<string>;
  destroy?: () => void;
}

interface PromptLanguageModelAPI {
  availability?: () => Promise<string>;
  capabilities?: () => Promise<{ available?: string }>;
  create: (options?: {
    systemPrompt?: string;
    initialPrompts?: Array<{ role: "system" | "user" | "assistant"; content: string }>;
    signal?: AbortSignal;
  }) => Promise<PromptLanguageModelSession>;
}

function getLanguageModelApi(): PromptLanguageModelAPI | null {
  if (typeof window === "undefined") return null;
  const g = globalThis as unknown as {
    LanguageModel?: PromptLanguageModelAPI;
    ai?: { languageModel?: PromptLanguageModelAPI };
  };
  if (g.LanguageModel && typeof g.LanguageModel.create === "function") {
    return g.LanguageModel;
  }
  if (g.ai?.languageModel && typeof g.ai.languageModel.create === "function") {
    return g.ai.languageModel;
  }
  return null;
}

export function loadZairaConfig(): ZairaConfig {
  if (typeof window === "undefined") return DEFAULT_ZAIRA_CONFIG;
  try {
    const raw = localStorage.getItem(ZAIRA_STORAGE_KEY);
    if (!raw) return DEFAULT_ZAIRA_CONFIG;
    const parsed = JSON.parse(raw) as Partial<ZairaConfig>;
    const mode: ZairaMode =
      parsed.mode === "auto" ||
      parsed.mode === "chrome" ||
      parsed.mode === "byok" ||
      parsed.mode === "local"
        ? parsed.mode
        : "auto";
    const preset: ZairaProviderPreset =
      parsed.preset === "gemini" ||
      parsed.preset === "groq" ||
      parsed.preset === "openrouter" ||
      parsed.preset === "ollama" ||
      parsed.preset === "custom"
        ? parsed.preset
        : "gemini";
    return {
      mode,
      preset,
      baseUrl:
        typeof parsed.baseUrl === "string" && parsed.baseUrl.trim()
          ? parsed.baseUrl.trim()
          : DEFAULT_ZAIRA_CONFIG.baseUrl,
      model:
        typeof parsed.model === "string" && parsed.model.trim()
          ? parsed.model.trim()
          : DEFAULT_ZAIRA_CONFIG.model,
      apiKey: typeof parsed.apiKey === "string" ? parsed.apiKey : "",
    };
  } catch {
    return DEFAULT_ZAIRA_CONFIG;
  }
}

export function saveZairaConfig(config: ZairaConfig): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ZAIRA_STORAGE_KEY, JSON.stringify(config));
  } catch {
  }
}

export function isLocalOllamaUrl(baseUrl: string): boolean {
  const lower = baseUrl.trim().toLowerCase();
  return lower.includes("localhost:11434") || lower.includes("127.0.0.1:11434");
}

export function isByokConfigured(config: ZairaConfig): boolean {
  if (!config.baseUrl.trim() || !config.model.trim()) return false;
  if (isLocalOllamaUrl(config.baseUrl) || config.preset === "ollama") return true;
  return config.apiKey.trim().length > 0;
}

export function getEngineBadgeLabel(
  config: ZairaConfig,
  chromeStatus: ChromeAiStatus
): string {
  if (config.mode === "local") return "Local";
  if (config.mode === "chrome") {
    return chromeStatus === "ready" ? "Chrome AI" : `Chrome AI · ${chromeStatus}`;
  }
  if (config.mode === "byok") {
    const label =
      config.preset === "custom" ? "BYOK" : PROVIDER_PRESETS[config.preset].label;
    return `BYOK · ${label}`;
  }
  if (chromeStatus === "ready") return "Auto · Chrome AI";
  if (isByokConfigured(config)) {
    const label =
      config.preset === "custom" ? "BYOK" : PROVIDER_PRESETS[config.preset].label;
    return `Auto · ${label}`;
  }
  return "Auto · Local";
}

function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function matchToolsWithScore(
  query: string,
  limit = 5
): { tools: ToolItem[]; topScore: number } {
  const rawLower = query.trim().toLowerCase();
  if (!rawLower) return { tools: [], topScore: 0 };

  const tokens = tokenize(rawLower);
  const originalSet = new Set(tokens);
  const expanded: Array<{ token: string; weight: number }> = [];
  const seen = new Set<string>();

  for (const token of tokens) {
    if (!seen.has(token)) {
      seen.add(token);
      expanded.push({ token, weight: 1 });
    }
    const syns = SYNONYM_MAP[token];
    if (syns) {
      for (const s of syns) {
        if (!seen.has(s)) {
          seen.add(s);
          expanded.push({ token: s, weight: originalSet.has(s) ? 1 : 0.65 });
        }
      }
    }
  }

  const scored: Array<{ tool: ToolItem; score: number }> = [];

  for (let i = 0; i < INDEXED_TOOLS.length; i++) {
    const entry = INDEXED_TOOLS[i];
    let score = 0;

    if (entry.name === rawLower || entry.slug === rawLower) score += 40;
    else if (entry.name.includes(rawLower)) score += 18;
    if (entry.desc.includes(rawLower)) score += 8;

    for (let j = 0; j < expanded.length; j++) {
      const { token, weight } = expanded[j];
      if (entry.name.includes(token)) score += 10 * weight;
      if (entry.slug.includes(token)) score += 8 * weight;
      if (entry.kwText.includes(token)) score += 6 * weight;
      if (entry.cat.includes(token) || entry.catLabel.includes(token)) score += 5 * weight;
      if (entry.desc.includes(token)) score += 3 * weight;
    }

    if (score > 0) {
      scored.push({ tool: entry.tool, score: score + entry.boost });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return {
    tools: scored.slice(0, limit).map((s) => s.tool),
    topScore: scored[0]?.score ?? 0,
  };
}

export function matchTools(query: string, limit = 5): ToolItem[] {
  return matchToolsWithScore(query, limit).tools;
}

export async function detectChromeAiStatus(): Promise<ChromeAiStatus> {
  const api = getLanguageModelApi();
  if (!api) return "unavailable";

  try {
    if (typeof api.availability === "function") {
      const status = (await api.availability()).toLowerCase();
      if (status === "available" || status === "readily") return "ready";
      if (
        status === "downloadable" ||
        status === "downloading" ||
        status === "after-download"
      ) {
        return "downloadable";
      }
      return "unavailable";
    }
    if (typeof api.capabilities === "function") {
      const caps = await api.capabilities();
      const avail = (caps?.available ?? "").toLowerCase();
      if (avail === "readily" || avail === "available") return "ready";
      if (avail === "after-download" || avail === "downloadable") return "downloadable";
      return "unavailable";
    }
    return "unavailable";
  } catch {
    return "unavailable";
  }
}

function buildSystemPrompt(matched: ToolItem[]): string {
  if (!matched.length) {
    return "Brief assistant for Toolr (client-side browser utilities). Reply concisely.";
  }
  const list = matched.map((t) => `${t.name} (/tools/${t.slug})`).join("; ");
  return `Brief assistant for Toolr. Reply concisely. Matching tools: ${list}`;
}

export function formatLocalReply(query: string, matched: ToolItem[]): string {
  if (matched.length === 0) {
    return `No direct match for "${query.trim()}". Try keywords like compress pdf, remove background, loan emi, or format json.`;
  }
  const top = matched[0];
  const extras = matched.slice(1).map((t) => t.name).join(", ");
  if (!extras) return `**${top.name}** — ${top.description}`;
  return `Top match: **${top.name}** (${top.description}). Also relevant: ${extras}.`;
}

function createTimeoutSignal(ms: number, outer?: AbortSignal): {
  signal: AbortSignal;
  cleanup: () => void;
} {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), ms);
  const onOuterAbort = () => controller.abort();
  outer?.addEventListener("abort", onOuterAbort, { once: true });

  return {
    signal: controller.signal,
    cleanup: () => {
      globalThis.clearTimeout(timer);
      outer?.removeEventListener("abort", onOuterAbort);
    },
  };
}

async function readSseStream(
  res: Response,
  extractDelta: (json: unknown) => string,
  onToken?: (accumulated: string) => void
): Promise<string> {
  if (!res.body) return "";
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let accumulated = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let nlIndex = buffer.indexOf("\n");
    while (nlIndex !== -1) {
      const line = buffer.slice(0, nlIndex).trim();
      buffer = buffer.slice(nlIndex + 1);
      nlIndex = buffer.indexOf("\n");

      if (!line.startsWith("data:")) continue;
      const payload = line.slice(5).trim();
      if (!payload || payload === "[DONE]") continue;

      try {
        const parsed = JSON.parse(payload) as unknown;
        const delta = extractDelta(parsed);
        if (delta) {
          accumulated += delta;
          onToken?.(accumulated);
        }
      } catch {
      }
    }
  }

  return accumulated.trim();
}

async function askChromeAi(
  query: string,
  matched: ToolItem[],
  options?: ZairaAskOptions
): Promise<string> {
  const api = getLanguageModelApi();
  if (!api) {
    throw new Error("Chrome AI is unavailable in this browser.");
  }

  const { signal, cleanup } = createTimeoutSignal(12000, options?.signal);
  let session: PromptLanguageModelSession | null = null;
  try {
    const systemPrompt = buildSystemPrompt(matched);
    session = await api.create({
      systemPrompt,
      initialPrompts: [{ role: "system", content: systemPrompt }],
      signal,
    });

    if (typeof session.promptStreaming === "function") {
      const stream = session.promptStreaming(query, { signal });
      let accumulated = "";
      for await (const chunk of stream) {
        accumulated += chunk;
        options?.onToken?.(accumulated);
      }
      return accumulated.trim() || formatLocalReply(query, matched);
    }

    const output = await session.prompt(query, { signal });
    const text = output.trim() || formatLocalReply(query, matched);
    options?.onToken?.(text);
    return text;
  } finally {
    cleanup();
    session?.destroy?.();
  }
}

async function askByok(
  query: string,
  history: ZairaMessage[],
  config: ZairaConfig,
  matched: ToolItem[],
  options?: ZairaAskOptions
): Promise<string> {
  const baseUrl = config.baseUrl.trim().replace(/\/+$/, "");
  const model = config.model.trim();
  const apiKey = config.apiKey.trim();
  const systemPrompt = buildSystemPrompt(matched);

  if (!baseUrl || !model) {
    throw new Error("Enter both a Base URL and Model in Zaira settings.");
  }

  const recentHistory = history.slice(-4).map((m) => ({
    role: m.role,
    content: m.content,
  }));

  const isLocal = isLocalOllamaUrl(baseUrl) || config.preset === "ollama";
  const { signal, cleanup } = createTimeoutSignal(isLocal ? 3000 : 10000, options?.signal);

  try {
    const isGemini =
      config.preset === "gemini" ||
      baseUrl.includes("generativelanguage.googleapis.com");

    if (isGemini) {
      if (!apiKey) {
        throw new Error("Add your Gemini API key in Zaira settings.");
      }
      const generationConfig: Record<string, unknown> = {
        maxOutputTokens: 220,
      };
      if (model.includes("gemini-2.5")) {
        generationConfig.thinkingConfig = { thinkingBudget: 0 };
      }

      const url = `${baseUrl}/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`;
      const res = await fetch(url, {
        method: "POST",
        signal,
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          generationConfig,
          contents: [
            ...recentHistory.map((m) => ({
              role: m.role === "assistant" ? "model" : "user",
              parts: [{ text: m.content }],
            })),
            { role: "user", parts: [{ text: query }] },
          ],
        }),
      });

      if (!res.ok) {
        const errBody = await res.text().catch(() => "");
        throw new Error(
          `Gemini error (${res.status}): ${errBody.slice(0, 180) || res.statusText}`
        );
      }

      const text = await readSseStream(
        res,
        (json) => {
          const d = json as {
            candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
          };
          return d.candidates?.[0]?.content?.parts?.map((p) => p.text ?? "").join("") ?? "";
        },
        options?.onToken
      );

      if (!text) throw new Error("Gemini returned an empty response.");
      return text;
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (apiKey) {
      headers.Authorization = `Bearer ${apiKey}`;
    } else if (!isLocal) {
      throw new Error("Add an API key in Zaira settings (or switch to Ollama Local).");
    }

    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      signal,
      headers,
      body: JSON.stringify({
        model,
        stream: true,
        max_tokens: 220,
        messages: [
          { role: "system", content: systemPrompt },
          ...recentHistory,
          { role: "user", content: query },
        ],
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(
        `Provider error (${res.status}): ${errBody.slice(0, 180) || res.statusText}`
      );
    }

    const text = await readSseStream(
      res,
      (json) => {
        const d = json as {
          choices?: Array<{
            delta?: { content?: string };
            message?: { content?: string };
          }>;
        };
        return d.choices?.[0]?.delta?.content ?? d.choices?.[0]?.message?.content ?? "";
      },
      options?.onToken
    );

    if (!text) throw new Error("Provider returned an empty response.");
    return text;
  } finally {
    cleanup();
  }
}

export async function askZaira(
  query: string,
  history: ZairaMessage[],
  config: ZairaConfig,
  chromeStatus: ChromeAiStatus,
  options?: ZairaAskOptions
): Promise<ZairaResponse> {
  const { tools: matched, topScore } = matchToolsWithScore(query, 5);

  if (config.mode === "local") {
    const content = formatLocalReply(query, matched);
    return { content, engineLabel: "Local", tools: matched };
  }

  if (config.mode === "chrome") {
    if (chromeStatus !== "ready") {
      throw new Error(
        chromeStatus === "downloadable"
          ? "Chrome AI model is not downloaded yet."
          : "Chrome AI is unavailable in this browser."
      );
    }
    const content = await askChromeAi(query, matched, options);
    return { content, engineLabel: "Chrome AI", tools: matched };
  }

  if (config.mode === "byok") {
    const label =
      config.preset === "custom" ? "BYOK" : PROVIDER_PRESETS[config.preset].label;
    const content = await askByok(query, history, config, matched, options);
    return { content, engineLabel: label, tools: matched };
  }

  const wantsConversationalAi = CONVERSATIONAL_RE.test(query);
  if (!wantsConversationalAi && topScore >= 12) {
    return {
      content: formatLocalReply(query, matched),
      engineLabel: "Auto · Local",
      tools: matched,
    };
  }

  if (chromeStatus === "ready") {
    try {
      const content = await askChromeAi(query, matched, options);
      return { content, engineLabel: "Auto · Chrome AI", tools: matched };
    } catch {
      if (options?.signal?.aborted) throw new Error("Cancelled.");
    }
  }

  if (isByokConfigured(config)) {
    try {
      const label =
        config.preset === "custom" ? "BYOK" : PROVIDER_PRESETS[config.preset].label;
      const content = await askByok(query, history, config, matched, options);
      return { content, engineLabel: `Auto · ${label}`, tools: matched };
    } catch {
      if (options?.signal?.aborted) throw new Error("Cancelled.");
    }
  }

  return {
    content: formatLocalReply(query, matched),
    engineLabel: "Auto · Local",
    tools: matched,
  };
}
