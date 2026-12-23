# Toolr

Local-first browser utilities for resumes, documents, media, finance, and developer workflows. Runs directly in the browser as a static export with no backend runtime, accounts, or file uploads.

## Highlights

- **302 utilities across 9 categories** — Resume & Career, Image, PDF, Video, Audio, Money, Text, Everyday, and Developer.
- **Command Palette (`Ctrl+K` / `Cmd+K`)** — Live header search and keyboard-navigable modal switcher.
- **Zaira assistant (`Ctrl+J` / `Cmd+J`)** — Instant local tool matching, Chrome On-Device AI where available, or optional BYOK providers (Gemini, Groq, OpenRouter, Ollama Local) with streaming.
- **Smart Dropzone** — Drop any file to jump to compatible utilities.
- **Light & Dark theme** — Toggle persisted in `localStorage` with system-preference default.
- **Offline-ready PWA** — `manifest.json`, service worker (`sw.js`), and predictable static icons in `public/`.

## Categories

| Category | Scope |
| :--- | :--- |
| **Resume & Career** | Resume builder, ATS checks, PDF compression, cover letters, interview & offer tools |
| **Image** | Converter, compressor, resizer, background remover, cropper, EXIF stripper, SVG & color tools |
| **PDF** | Merge, split, compress, organize, rotate, crop, sign, watermark, redact, and exports |
| **Video** | Screen recorder, frame capture, metadata inspector, subtitle shifter, bitrate & timecode tools |
| **Audio** | Cutter, voice recorder, TTS/STT, tone & noise generators, metronome, waveform viewer |
| **Money** | Bill/expense splitters, EMI, SIP, compound interest, invoices, budgets, margin, ROI |
| **Text** | Diff checker, Markdown preview, regex find & replace, counters, encoders, cleaners |
| **Everyday** | File compressor, QR & barcodes, unit & date converters, timers, ZIP tools, signature pad |
| **Developer** | JSON/YAML/CSV/XML/SQL, JWT/HMAC/RSA crypto, regex, CSS builders, CIDR, headers, Git helpers |

## Local Development

```bash
git clone https://github.com/tysonnx/toolr.git
cd toolr
npm install
npm run dev
```

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

The static bundle is generated in `out/`.

## Cloudflare Pages Deployment

- **Framework preset:** `Next.js (Static HTML Export)`
- **Build command:** `npm run build`
- **Build output directory:** `out`
- **Environment variable:** `NODE_VERSION=22` (also pinned in `.node-version`)

Static security and cache headers are defined in `public/_headers`.

- **Environment variable:** `NODE_VERSION=22` (also pinned in `.node-version`)

Static security and cache headers are defined in `public/_headers`.