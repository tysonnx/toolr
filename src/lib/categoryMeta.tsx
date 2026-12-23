import type { ReactNode } from "react";
import {
  BriefcaseBusiness,
  Code2,
  FileText,
  Film,
  Image as ImageIcon,
  Music,
  Sparkles,
  Type,
  Wallet,
} from "lucide-react";
import type { CategoryId } from "@/config/tools";

export const CATEGORY_LABELS: Record<CategoryId, string> = {
  resume: "Resume & Career",
  image: "Image",
  pdf: "PDF",
  video: "Video",
  audio: "Audio",
  money: "Money",
  text: "Text",
  everyday: "Everyday",
  dev: "Developer",
};

export interface CategoryAccent {
  badge: string;
  hoverBorder: string;
  activeNav: string;
  dot: string;
  text: string;
  pill: string;
}

export const CATEGORY_ACCENTS: Record<CategoryId, CategoryAccent> = {
  resume: {
    badge:
      "border-indigo-200/80 bg-indigo-50 text-indigo-600 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-400",
    hoverBorder: "hover:border-indigo-400/70 dark:hover:border-indigo-500/45",
    activeNav:
      "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
    dot: "bg-indigo-500",
    text: "text-indigo-600 dark:text-indigo-400",
    pill: "border-indigo-200 bg-indigo-50 text-indigo-700 dark:border-indigo-500/25 dark:bg-indigo-500/10 dark:text-indigo-300",
  },
  image: {
    badge:
      "border-sky-200/80 bg-sky-50 text-sky-600 dark:border-sky-500/20 dark:bg-sky-500/10 dark:text-sky-400",
    hoverBorder: "hover:border-sky-400/70 dark:hover:border-sky-500/45",
    activeNav: "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
    dot: "bg-sky-500",
    text: "text-sky-600 dark:text-sky-400",
    pill: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-500/25 dark:bg-sky-500/10 dark:text-sky-300",
  },
  pdf: {
    badge:
      "border-rose-200/80 bg-rose-50 text-rose-600 dark:border-rose-500/20 dark:bg-rose-500/10 dark:text-rose-400",
    hoverBorder: "hover:border-rose-400/70 dark:hover:border-rose-500/45",
    activeNav:
      "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    dot: "bg-rose-500",
    text: "text-rose-600 dark:text-rose-400",
    pill: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-500/25 dark:bg-rose-500/10 dark:text-rose-300",
  },
  video: {
    badge:
      "border-violet-200/80 bg-violet-50 text-violet-600 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-400",
    hoverBorder: "hover:border-violet-400/70 dark:hover:border-violet-500/45",
    activeNav:
      "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
    dot: "bg-violet-500",
    text: "text-violet-600 dark:text-violet-400",
    pill: "border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-500/25 dark:bg-violet-500/10 dark:text-violet-300",
  },
  audio: {
    badge:
      "border-purple-200/80 bg-purple-50 text-purple-600 dark:border-purple-500/20 dark:bg-purple-500/10 dark:text-purple-400",
    hoverBorder: "hover:border-purple-400/70 dark:hover:border-purple-500/45",
    activeNav:
      "bg-purple-50 text-purple-700 dark:bg-purple-500/15 dark:text-purple-300",
    dot: "bg-purple-500",
    text: "text-purple-600 dark:text-purple-400",
    pill: "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-500/25 dark:bg-purple-500/10 dark:text-purple-300",
  },
  money: {
    badge:
      "border-amber-200/80 bg-amber-50 text-amber-600 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400",
    hoverBorder: "hover:border-amber-400/70 dark:hover:border-amber-500/45",
    activeNav:
      "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    dot: "bg-amber-500",
    text: "text-amber-600 dark:text-amber-400",
    pill: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/25 dark:bg-amber-500/10 dark:text-amber-300",
  },
  text: {
    badge:
      "border-teal-200/80 bg-teal-50 text-teal-600 dark:border-teal-500/20 dark:bg-teal-500/10 dark:text-teal-400",
    hoverBorder: "hover:border-teal-400/70 dark:hover:border-teal-500/45",
    activeNav:
      "bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
    dot: "bg-teal-500",
    text: "text-teal-600 dark:text-teal-400",
    pill: "border-teal-200 bg-teal-50 text-teal-700 dark:border-teal-500/25 dark:bg-teal-500/10 dark:text-teal-300",
  },
  everyday: {
    badge:
      "border-orange-200/80 bg-orange-50 text-orange-600 dark:border-orange-500/20 dark:bg-orange-500/10 dark:text-orange-400",
    hoverBorder: "hover:border-orange-400/70 dark:hover:border-orange-500/45",
    activeNav:
      "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
    dot: "bg-orange-500",
    text: "text-orange-600 dark:text-orange-400",
    pill: "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-500/25 dark:bg-orange-500/10 dark:text-orange-300",
  },
  dev: {
    badge:
      "border-emerald-200/80 bg-emerald-50 text-emerald-600 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400",
    hoverBorder: "hover:border-emerald-400/70 dark:hover:border-emerald-500/45",
    activeNav:
      "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    dot: "bg-emerald-500",
    text: "text-emerald-600 dark:text-emerald-400",
    pill: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/25 dark:bg-emerald-500/10 dark:text-emerald-300",
  },
};

export function renderCategoryIcon(category: CategoryId, className = "h-4 w-4"): ReactNode {
  switch (category) {
    case "resume":
      return <BriefcaseBusiness className={className} />;
    case "image":
      return <ImageIcon className={className} />;
    case "pdf":
      return <FileText className={className} />;
    case "video":
      return <Film className={className} />;
    case "audio":
      return <Music className={className} />;
    case "money":
      return <Wallet className={className} />;
    case "text":
      return <Type className={className} />;
    case "everyday":
      return <Sparkles className={className} />;
    case "dev":
      return <Code2 className={className} />;
  }
}
