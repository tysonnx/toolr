import type { FFmpeg } from "@ffmpeg/ffmpeg";

const CORE_BASE = "https://unpkg.com/@ffmpeg/core@0.12.10/dist/umd";

let cachedInstance: FFmpeg | null = null;
let loadingPromise: Promise<FFmpeg> | null = null;

export async function loadFfmpeg(
  onStatus?: (msg: string) => void
): Promise<{ ffmpeg: FFmpeg; fetchFile: (input: File | Blob | string) => Promise<Uint8Array> }> {
  const { fetchFile, toBlobURL } = await import("@ffmpeg/util");

  if (cachedInstance && cachedInstance.loaded) {
    return { ffmpeg: cachedInstance, fetchFile };
  }

  if (!loadingPromise) {
    loadingPromise = (async () => {
      onStatus?.("Loading FFmpeg WASM runtime (first run only)...");
      const { FFmpeg } = await import("@ffmpeg/ffmpeg");
      const ffmpeg = new FFmpeg();
      const coreURL = await toBlobURL(`${CORE_BASE}/ffmpeg-core.js`, "text/javascript");
      const wasmURL = await toBlobURL(`${CORE_BASE}/ffmpeg-core.wasm`, "application/wasm");
      await ffmpeg.load({ coreURL, wasmURL });
      cachedInstance = ffmpeg;
      return ffmpeg;
    })().catch((err) => {
      loadingPromise = null;
      throw err;
    });
  }

  const ffmpeg = await loadingPromise;
  return { ffmpeg, fetchFile };
}

export function isCrossOriginIsolated(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(window.crossOriginIsolated);
}
