export interface PipelinePayload {
  type: "json" | "text" | "url";
  value: string;
  from?: string;
}

const KEY = "toolr:pipeline";

export function sendToPipeline(payload: PipelinePayload) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(KEY, JSON.stringify(payload));
}

export function consumePipeline(expectedType?: PipelinePayload["type"]): PipelinePayload | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(KEY);
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as PipelinePayload;
    if (expectedType && data.type !== expectedType) return null;
    sessionStorage.removeItem(KEY);
    return data;
  } catch {
    sessionStorage.removeItem(KEY);
    return null;
  }
}