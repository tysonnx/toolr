import type { ReactNode } from "react";
import {
  Activity,
  AlignLeft,
  Archive,
  ArrowLeftRight,
  Award,
  BarChart3,
  Binary,
  BookOpen,
  Braces,
  BriefcaseBusiness,
  Calculator,
  Calendar,
  CheckSquare,
  Clock,
  Code2,
  Coins,
  Compass,
  Contrast,
  Copy,
  CreditCard,
  Crop,
  Database,
  Diff,
  Dices,
  Droplet,
  Eraser,
  Eye,
  FileArchive,
  FileCheck,
  FileCode2,
  FileImage,
  FileJson,
  FileKey,
  FileMinus,
  FilePlus,
  FileSpreadsheet,
  FileText,
  FileType,
  Film,
  Fingerprint,
  Flame,
  Gauge,
  GitBranch,
  Globe,
  Grid3x3,
  Hash,
  HeartPulse,
  Image as ImageIcon,
  KeyRound,
  Layers,
  LayoutGrid,
  Link2,
  ListChecks,
  ListOrdered,
  Lock,
  Mail,
  Maximize2,
  MessageSquareText,
  Mic,
  Minimize2,
  Music,
  Network,
  Palette,
  PenTool,
  Percent,
  PieChart,
  Play,
  QrCode,
  Quote,
  Radio,
  Receipt,
  Repeat,
  RotateCw,
  Ruler,
  Scale,
  ScanSearch,
  Scissors,
  SearchCode,
  Shield,
  ShieldCheck,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Stamp,
  Subtitles,
  Table,
  Tag,
  Terminal,
  TextCursorInput,
  Timer,
  TrendingUp,
  Type,
  Unlock,
  Upload,
  UserCheck,
  Users,
  Video,
  Volume2,
  Wallet,
  Wand2,
  Waves,
  Zap,
} from "lucide-react";
import type { ToolItem } from "@/config/tools";

function match(hay: string, terms: string[]): boolean {
  for (const term of terms) {
    if (hay.includes(term)) return true;
  }
  return false;
}

export function renderToolIcon(tool: ToolItem, className = "h-4 w-4"): ReactNode {
  const s = tool.slug.toLowerCase();
  const hay = `${s} ${tool.name.toLowerCase()}`;

  if (match(s, ["background-remover"])) return <Wand2 className={className} />;
  if (match(s, ["file-compressor"])) return <FileArchive className={className} />;
  if (match(s, ["qr-generator", "qr-"])) return <QrCode className={className} />;
  if (match(s, ["barcode"])) return <ScanSearch className={className} />;
  if (match(s, ["diff-checker", "diff"])) return <Diff className={className} />;
  if (match(s, ["password", "passphrase", "pin-gen"])) return <KeyRound className={className} />;
  if (match(s, ["uuid", "ulid", "nanoid"])) return <Fingerprint className={className} />;
  if (match(s, ["cron"])) return <Clock className={className} />;
  if (match(s, ["regex"])) return <SearchCode className={className} />;
  if (match(s, ["zip", "archive", "gzip"])) return <Archive className={className} />;
  if (match(s, ["compress", "shrink", "minify"])) return <Minimize2 className={className} />;

  switch (tool.category) {
    case "resume": {
      if (match(hay, ["ats", "scanner", "compatibility", "score"])) return <ScanSearch className={className} />;
      if (match(hay, ["template", "gallery", "layout"])) return <LayoutGrid className={className} />;
      if (match(hay, ["cover letter", "cover-letter", "resignation", "thank-you", "email", "follow-up"])) return <Mail className={className} />;
      if (match(hay, ["pdf", "export", "print"])) return <FileText className={className} />;
      if (match(hay, ["bullet", "verb", "summary", "headline", "bio", "objective"])) return <Sparkles className={className} />;
      if (match(hay, ["keyword", "match", "checker", "length", "audit", "checklist"])) return <ListChecks className={className} />;
      if (match(hay, ["reference", "interview", "linkedin", "career", "portfolio", "offer", "salary"])) return <UserCheck className={className} />;
      if (match(hay, ["skill", "achievement", "award", "metric"])) return <Award className={className} />;
      if (match(hay, ["plain text", "plain-text", "markdown", "html"])) return <FileCode2 className={className} />;
      if (match(hay, ["compare", "diff"])) return <Diff className={className} />;
      if (match(hay, ["builder", "maker", "generator"])) return <FileCheck className={className} />;
      return <BriefcaseBusiness className={className} />;
    }

    case "image": {
      if (match(hay, ["crop", "circle"])) return <Crop className={className} />;
      if (match(hay, ["resize", "dimension", "upscale", "aspect"])) return <Maximize2 className={className} />;
      if (match(hay, ["rotate", "flip", "mirror"])) return <RotateCw className={className} />;
      if (match(hay, ["color", "palette", "picker", "eyedropper", "hex", "gradient"])) return <Palette className={className} />;
      if (match(hay, ["blur", "pixelate", "adjust", "filter", "brightness", "contrast", "grayscale", "sepia"])) return <SlidersHorizontal className={className} />;
      if (match(hay, ["contrast", "wcag"])) return <Contrast className={className} />;
      if (match(hay, ["watermark", "stamp", "border", "frame", "badge"])) return <Stamp className={className} />;
      if (match(hay, ["collage", "grid", "split", "side-by-side", "compare", "sprite"])) return <Grid3x3 className={className} />;
      if (match(hay, ["meme", "caption", "quote"])) return <MessageSquareText className={className} />;
      if (match(hay, ["exif", "metadata", "strip", "privacy"])) return <Eraser className={className} />;
      if (match(hay, ["svg"])) return <PenTool className={className} />;
      if (match(hay, ["base64", "data uri"])) return <Binary className={className} />;
      if (match(hay, ["convert", "webp", "png", "jpg", "bmp", "ico", "favicon"])) return <ArrowLeftRight className={className} />;
      if (match(hay, ["passport", "avatar", "profile", "id photo"])) return <UserCheck className={className} />;
      if (match(hay, ["remove", "white", "bg", "transparent"])) return <Wand2 className={className} />;
      if (match(hay, ["rounded", "corner", "shadow"])) return <Layers className={className} />;
      if (match(hay, ["invert", "duotone", "tint", "hue"])) return <Droplet className={className} />;
      return <ImageIcon className={className} />;
    }

    case "pdf": {
      if (match(hay, ["merge", "combine", "join"])) return <Layers className={className} />;
      if (match(hay, ["split", "extract", "burst"])) return <Scissors className={className} />;
      if (match(hay, ["image-to-pdf", "jpg", "png", "photo"])) return <FileImage className={className} />;
      if (match(hay, ["rotate"])) return <RotateCw className={className} />;
      if (match(hay, ["crop"])) return <Crop className={className} />;
      if (match(hay, ["watermark", "stamp"])) return <Stamp className={className} />;
      if (match(hay, ["sign", "signature", "fill"])) return <PenTool className={className} />;
      if (match(hay, ["protect", "lock", "encrypt"])) return <Lock className={className} />;
      if (match(hay, ["unlock", "decrypt"])) return <Unlock className={className} />;
      if (match(hay, ["redact", "blackout"])) return <Eraser className={className} />;
      if (match(hay, ["number", "page-number", "header", "footer", "bates"])) return <ListOrdered className={className} />;
      if (match(hay, ["organize", "reorder", "arrange", "delete", "blank", "duplicate"])) return <LayoutGrid className={className} />;
      if (match(hay, ["metadata", "info", "inspect", "count"])) return <Eye className={className} />;
      if (match(hay, ["markdown", "html", "text", "txt", "to-text"])) return <FileType className={className} />;
      if (match(hay, ["invoice", "receipt", "quote"])) return <Receipt className={className} />;
      if (match(hay, ["repair", "fix", "flatten"])) return <ShieldCheck className={className} />;
      if (match(hay, ["remove"])) return <FileMinus className={className} />;
      if (match(hay, ["add", "create", "new"])) return <FilePlus className={className} />;
      return <FileText className={className} />;
    }

    case "video": {
      if (match(hay, ["screen", "record"])) return <Video className={className} />;
      if (match(hay, ["frame", "capture", "thumbnail", "snapshot"])) return <FileImage className={className} />;
      if (match(hay, ["subtitle", "srt", "vtt", "caption"])) return <Subtitles className={className} />;
      if (match(hay, ["timecode", "duration", "speed"])) return <Timer className={className} />;
      if (match(hay, ["bitrate", "size", "calc"])) return <Gauge className={className} />;
      if (match(hay, ["inspect", "metadata", "info"])) return <Eye className={className} />;
      if (match(hay, ["play", "loop"])) return <Play className={className} />;
      return <Film className={className} />;
    }

    case "audio": {
      if (match(hay, ["cut", "trim", "slice"])) return <Scissors className={className} />;
      if (match(hay, ["voice", "record", "mic"])) return <Mic className={className} />;
      if (match(hay, ["speech-to-text", "transcribe", "dictat"])) return <MessageSquareText className={className} />;
      if (match(hay, ["text-to-speech", "tts", "speak", "read"])) return <Volume2 className={className} />;
      if (match(hay, ["waveform", "visual", "tone", "freq", "hz", "sine"])) return <Waves className={className} />;
      if (match(hay, ["noise", "ambient", "focus", "rain"])) return <Radio className={className} />;
      if (match(hay, ["metronome", "bpm", "tempo", "tap"])) return <Activity className={className} />;
      if (match(hay, ["bitrate", "size", "calc"])) return <Gauge className={className} />;
      return <Music className={className} />;
    }

    case "money": {
      if (match(hay, ["invoice", "receipt", "quote", "bill"])) return <Receipt className={className} />;
      if (match(hay, ["split", "expense", "rent", "roommate"])) return <Users className={className} />;
      if (match(hay, ["tip", "discount", "vat", "gst", "tax", "margin", "markup", "percent"])) return <Percent className={className} />;
      if (match(hay, ["compound", "sip", "roi", "invest", "growth", "inflation", "saving", "retire", "cagr"])) return <TrendingUp className={className} />;
      if (match(hay, ["loan", "emi", "mortgage", "debt", "amort", "credit"])) return <CreditCard className={className} />;
      if (match(hay, ["budget", "pie", "allocation", "fire", "net-worth"])) return <PieChart className={className} />;
      if (match(hay, ["break-even", "profit", "revenue", "chart"])) return <BarChart3 className={className} />;
      if (match(hay, ["salary", "hourly", "wage", "freelance", "pay", "rate", "bonus"])) return <Coins className={className} />;
      if (match(hay, ["currency", "convert"])) return <ArrowLeftRight className={className} />;
      if (match(hay, ["calc"])) return <Calculator className={className} />;
      return <Wallet className={className} />;
    }

    case "text": {
      if (match(hay, ["markdown", "md"])) return <BookOpen className={className} />;
      if (match(hay, ["word", "char", "read", "flesch", "syllable", "stat", "density"])) return <AlignLeft className={className} />;
      if (match(hay, ["case", "slug", "camel", "snake", "title", "fancy", "unicode", "upside", "morse"])) return <Type className={className} />;
      if (match(hay, ["sort", "number", "bullet", "list", "prefix", "suffix", "dedup", "duplicate"])) return <ListOrdered className={className} />;
      if (match(hay, ["find", "replace", "strip", "clean", "trim", "escape"])) return <Eraser className={className} />;
      if (match(hay, ["reverse", "flip", "shuffle", "scramble"])) return <Shuffle className={className} />;
      if (match(hay, ["quote", "smart"])) return <Quote className={className} />;
      if (match(hay, ["email"])) return <Mail className={className} />;
      if (match(hay, ["url", "link"])) return <Link2 className={className} />;
      if (match(hay, ["hashtag", "tag"])) return <Tag className={className} />;
      if (match(hay, ["note", "pad", "scratch", "draft"])) return <FileText className={className} />;
      if (match(hay, ["lorem", "dummy", "placeholder"])) return <Copy className={className} />;
      if (match(hay, ["pomodoro", "timer"])) return <Timer className={className} />;
      if (match(hay, ["extract", "filter", "grep"])) return <SearchCode className={className} />;
      return <TextCursorInput className={className} />;
    }

    case "everyday": {
      if (match(hay, ["age", "date", "day", "calendar", "birthday", "week", "year", "leap"])) return <Calendar className={className} />;
      if (match(hay, ["clock", "time", "timezone", "world", "stopwatch", "countdown", "timer"])) return <Clock className={className} />;
      if (match(hay, ["bmi", "bmr", "calorie", "health", "water", "sleep", "pace", "heart", "macro"])) return <HeartPulse className={className} />;
      if (match(hay, ["dice", "roll", "coin", "wheel", "spin", "random", "lottery", "team"])) return <Dices className={className} />;
      if (match(hay, ["unit", "length", "weight", "temp", "speed", "area", "volume", "angle", "fuel", "pressure"])) return <Ruler className={className} />;
      if (match(hay, ["percent", "ratio", "fraction", "average", "mean", "grade", "gpa", "calc", "equation", "prime", "math", "quadratic"])) return <Calculator className={className} />;
      if (match(hay, ["todo", "task", "check", "list", "habit", "streak"])) return <CheckSquare className={className} />;
      if (match(hay, ["signature", "draw", "sign"])) return <PenTool className={className} />;
      if (match(hay, ["compass", "coord", "geo", "distance", "map"])) return <Compass className={className} />;
      if (match(hay, ["power", "energy", "electric", "ohm", "watt", "flame"])) return <Flame className={className} />;
      if (match(hay, ["scale", "balance", "compare"])) return <Scale className={className} />;
      if (match(hay, ["upload", "share", "export"])) return <Upload className={className} />;
      return <Sparkles className={className} />;
    }

    case "dev": {
      if (match(hay, ["json", "yaml", "toml", "xml"])) return <FileJson className={className} />;
      if (match(hay, ["csv", "excel", "tsv", "sheet"])) return <FileSpreadsheet className={className} />;
      if (match(hay, ["table", "markdown-table"])) return <Table className={className} />;
      if (match(hay, ["sql", "db", "database", "query", "schema"])) return <Database className={className} />;
      if (match(hay, ["crypto", "hmac", "rsa", "ecdsa", "aes", "jwt", "hash", "sha", "md5", "pbkdf", "salt", "cert", "tls", "sri", "checksum"])) return <Shield className={className} />;
      if (match(hay, ["key", "secret", "token", "oauth", "nonce", "totp", "env"])) return <FileKey className={className} />;
      if (match(hay, ["git", "gitignore", "commit", "branch", "semver", "changelog"])) return <GitBranch className={className} />;
      if (match(hay, ["http", "url", "mime", "cors", "csp", "header", "curl", "rest", "api", "user-agent", "status", "dns", "webhook"])) return <Globe className={className} />;
      if (match(hay, ["ip", "cidr", "subnet", "mac", "port", "network", "ipv4", "ipv6"])) return <Network className={className} />;
      if (match(hay, ["binary", "hex", "octal", "bitwise", "ascii", "utf", "base64", "base32", "base58", "base", "byte", "endian", "encode", "decode"])) return <Binary className={className} />;
      if (match(hay, ["css", "flex", "grid", "shadow", "gradient", "radius", "clip", "clamp", "color", "tailwind", "bezier", "animation"])) return <Palette className={className} />;
      if (match(hay, ["html", "svg", "dom", "xpath", "meta", "og-", "robots", "sitemap"])) return <FileCode2 className={className} />;
      if (match(hay, ["chmod", "cli", "shell", "bash", "curl", "docker", "nginx", "terminal", "command"])) return <Terminal className={className} />;
      if (match(hay, ["time", "timestamp", "epoch", "duration", "iso"])) return <Clock className={className} />;
      if (match(hay, ["convert", "transform", "swap"])) return <Repeat className={className} />;
      if (match(hay, ["hash", "id", "number"])) return <Hash className={className} />;
      if (match(hay, ["perf", "bench", "size", "bundle", "fast"])) return <Zap className={className} />;
      if (match(hay, ["brace", "ast", "format", "pretty", "lint"])) return <Braces className={className} />;
      return <Code2 className={className} />;
    }
  }
}
