export type WheelGroup = "default" | "pdf" | "image" | "video" | "audio" | "data" | "text";

export interface WheelSlice {
  slug: string;
  label: string;
  subtitle: string;
  group: WheelGroup;
}

export const WHEEL_GROUP_LABELS: Record<WheelGroup, string> = {
  default: "Quick Actions",
  pdf: "PDF Actions",
  image: "Image Actions",
  video: "Video Actions",
  audio: "Audio Actions",
  data: "Data & Files",
  text: "Text & Docs",
};

export const WHEEL_ACTIONS: Record<WheelGroup, WheelSlice[]> = {
  default: [
    { slug: "merge-pdf", label: "Merge PDF", subtitle: "Combine files", group: "pdf" },
    { slug: "image-fit-100kb", label: "Fit 100 KB", subtitle: "Shrink image", group: "image" },
    { slug: "share-safely", label: "Share Safely", subtitle: "Blur private info", group: "image" },
    { slug: "clipboard-history", label: "Clipboard", subtitle: "Local history", group: "text" },
    { slug: "duplicate-finder", label: "Duplicates", subtitle: "SHA-256 scan", group: "data" },
    { slug: "password-generator", label: "Password", subtitle: "CSPRNG key", group: "default" },
    { slug: "json-formatter", label: "JSON", subtitle: "Format & lint", group: "data" },
    { slug: "image-color-picker", label: "Color Picker", subtitle: "Sample pixels", group: "image" },
  ],
  pdf: [
    { slug: "merge-pdf", label: "Merge", subtitle: "Combine PDFs", group: "pdf" },
    { slug: "compress-pdf", label: "Compress", subtitle: "Reduce size", group: "pdf" },
    { slug: "pdf-to-images", label: "To Images", subtitle: "PNG/JPG ZIP", group: "pdf" },
    { slug: "sign-pdf", label: "Sign", subtitle: "Add signature", group: "pdf" },
    { slug: "split-pdf", label: "Split", subtitle: "Extract pages", group: "pdf" },
    { slug: "redact-pdf", label: "Redact", subtitle: "Blackout text", group: "pdf" },
    { slug: "organize-pdf", label: "Organize", subtitle: "Reorder pages", group: "pdf" },
    { slug: "pdf-to-text", label: "To Text", subtitle: "Extract copy", group: "pdf" },
  ],
  image: [
    { slug: "background-remover", label: "Remove BG", subtitle: "Cutout subject", group: "image" },
    { slug: "image-fit-100kb", label: "Fit 100 KB", subtitle: "Target size", group: "image" },
    { slug: "ocr-extract-text", label: "OCR Text", subtitle: "Image to text", group: "image" },
    { slug: "image-converter", label: "Convert", subtitle: "PNG/JPG/WebP", group: "image" },
    { slug: "image-compressor", label: "Compress", subtitle: "Quality slider", group: "image" },
    { slug: "share-safely", label: "Share Safely", subtitle: "Blur sensitive", group: "image" },
    { slug: "exif-remover", label: "Strip EXIF", subtitle: "Clean metadata", group: "image" },
    { slug: "image-color-picker", label: "Color Picker", subtitle: "Pick hex/RGB", group: "image" },
  ],
  video: [
    { slug: "video-compressor", label: "Compress", subtitle: "Fit under 25 MB", group: "video" },
    { slug: "video-to-gif", label: "To GIF", subtitle: "Trim & export", group: "video" },
    { slug: "screen-recorder", label: "Record", subtitle: "Screen capture", group: "video" },
    { slug: "video-frame-capture", label: "Thumbnail", subtitle: "Capture frame", group: "video" },
    { slug: "media-inspector", label: "Inspect", subtitle: "Track metadata", group: "video" },
    { slug: "subtitle-shifter", label: "Subtitles", subtitle: "Shift .SRT/.VTT", group: "video" },
  ],
  audio: [
    { slug: "audio-cutter", label: "Trim Audio", subtitle: "Slice WAV/MP3", group: "audio" },
    { slug: "voice-recorder", label: "Record", subtitle: "Microphone", group: "audio" },
    { slug: "audio-waveform", label: "Waveform", subtitle: "PNG visual", group: "audio" },
    { slug: "media-inspector", label: "Inspect", subtitle: "Bitrate & len", group: "audio" },
    { slug: "tone-generator", label: "Tone Gen", subtitle: "Test Hz wave", group: "audio" },
    { slug: "white-noise", label: "Focus Sound", subtitle: "Ambient noise", group: "audio" },
  ],
  data: [
    { slug: "json-formatter", label: "JSON", subtitle: "Format & check", group: "data" },
    { slug: "csv-to-json", label: "CSV → JSON", subtitle: "Convert table", group: "data" },
    { slug: "duplicate-finder", label: "Duplicates", subtitle: "SHA-256 hash", group: "data" },
    { slug: "batch-rename", label: "Batch Rename", subtitle: "Export ZIP", group: "data" },
    { slug: "zip-tool", label: "ZIP Tool", subtitle: "Pack/unpack", group: "data" },
    { slug: "file-compressor", label: "Compress", subtitle: "Shrink file", group: "data" },
  ],
  text: [
    { slug: "word-counter", label: "Word Count", subtitle: "Stats & time", group: "text" },
    { slug: "case-converter", label: "Case", subtitle: "Title/camel", group: "text" },
    { slug: "diff-checker", label: "Diff", subtitle: "Compare text", group: "text" },
    { slug: "markdown-preview", label: "Markdown", subtitle: "Live preview", group: "text" },
    { slug: "clipboard-history", label: "Clipboard", subtitle: "Local history", group: "text" },
    { slug: "text-to-speech", label: "Read Aloud", subtitle: "Browser TTS", group: "text" },
  ],
};

export function detectWheelGroup(file: File): WheelGroup {
  const name = file.name.toLowerCase();
  const type = file.type.toLowerCase();
  if (type === "application/pdf" || name.endsWith(".pdf")) return "pdf";
  if (
    type.startsWith("image/") ||
    /\.(png|jpe?g|webp|gif|bmp|svg|ico|heic|heif|avif)$/.test(name)
  ) {
    return "image";
  }
  if (type.startsWith("video/") || /\.(mp4|mov|webm|mkv|avi|m4v)$/.test(name)) {
    return "video";
  }
  if (type.startsWith("audio/") || /\.(mp3|wav|ogg|m4a|flac|aac|opus)$/.test(name)) {
    return "audio";
  }
  if (/\.(json|csv|tsv|yaml|yml|xml|sql|zip|gz)$/.test(name)) return "data";
  if (type.startsWith("text/") || /\.(txt|md|srt|vtt|log)$/.test(name)) return "text";
  return "default";
}
