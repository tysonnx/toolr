export interface PipelinePayload {
  type: "json" | "text" | "url";
  value: string;
  from?: string;
}

const KEY = "toolr:pipeline";
const PENDING_FILE_META_KEY = "toolr:pending-file-meta";

let pendingFileInMemory: File | null = null;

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

export function setPendingFile(file: File | null) {
  pendingFileInMemory = file;
  if (typeof window === "undefined") return;
  if (!file) {
    sessionStorage.removeItem(PENDING_FILE_META_KEY);
    return;
  }
  try {
    sessionStorage.setItem(
      PENDING_FILE_META_KEY,
      JSON.stringify({ name: file.name, size: file.size, type: file.type })
    );
  } catch {
  }
}

export function consumePendingFile(): File | null {
  const file = pendingFileInMemory;
  pendingFileInMemory = null;
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(PENDING_FILE_META_KEY);
  }
  return file;
}
