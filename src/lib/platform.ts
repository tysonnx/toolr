export type RuntimePlatform = "tauri" | "capacitor" | "web";

export function getRuntimePlatform(): RuntimePlatform {
  if (typeof window === "undefined") return "web";
  const w = window as unknown as {
    __TAURI_INTERNALS__?: unknown;
    __TAURI__?: unknown;
    Capacitor?: { isNativePlatform?: () => boolean };
  };
  if (w.__TAURI_INTERNALS__ || w.__TAURI__) return "tauri";
  if (typeof w.Capacitor?.isNativePlatform === "function" && w.Capacitor.isNativePlatform()) {
    return "capacitor";
  }
  return "web";
}

export function isDesktopNative(): boolean {
  return getRuntimePlatform() === "tauri";
}

export function getPlatformBadgeLabel(platform?: "all" | "desktop"): string {
  return platform === "desktop" ? "Desktop Only" : "All Platforms";
}
