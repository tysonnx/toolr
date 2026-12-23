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

const BRAND_ACCENT: CategoryAccent = {
  badge:
    "border-indigo-200/70 bg-indigo-50/70 text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.12] dark:text-[#818CF8]",
  hoverBorder: "hover:border-indigo-400/70 dark:hover:border-indigo-500/45",
  activeNav:
    "bg-indigo-50 text-[#4F46E5] dark:bg-indigo-500/[0.14] dark:text-[#818CF8]",
  dot: "bg-[#4F46E5] dark:bg-[#6366F1]",
  text: "text-[#4F46E5] dark:text-[#818CF8]",
  pill: "border-indigo-200/80 bg-indigo-50/70 text-[#4F46E5] dark:border-indigo-500/25 dark:bg-indigo-500/[0.12] dark:text-[#818CF8]",
};

export const CATEGORY_ACCENTS: Record<CategoryId, CategoryAccent> = {
  resume: BRAND_ACCENT,
  image: BRAND_ACCENT,
  pdf: BRAND_ACCENT,
  video: BRAND_ACCENT,
  audio: BRAND_ACCENT,
  money: BRAND_ACCENT,
  text: BRAND_ACCENT,
  everyday: BRAND_ACCENT,
  dev: BRAND_ACCENT,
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
