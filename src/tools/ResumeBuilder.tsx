"use client";
import { useRef, useState } from "react";
import { Printer, Download, Upload, RotateCcw } from "lucide-react";
import { printSafeHtml } from "@/lib/safeHtml";

type TemplateId = "ats" | "modern" | "minimal" | "tech" | "accent" | "academic";

interface ResumeData {
  name: string;
  headline: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  summary: string;
  skills: string;
  experience: string;
  education: string;
  projects: string;
  certifications: string;
}

const KEY = "toolr:resume-builder-v1";

const DEFAULT_DATA: ResumeData = {
  name: "Alex Rivera",
  headline: "Senior Full-Stack Engineer",
  email: "alex.rivera@example.com",
  phone: "+1 (555) 234-5678",
  location: "San Francisco, CA",
  website: "linkedin.com/in/alexrivera • github.com/alexrivera",
  summary:
    "Product-focused full-stack engineer with 6+ years building fast TypeScript, React, and distributed Node.js systems serving 2M+ monthly users.",
  skills:
    "Languages: TypeScript, Python, SQL, Go\nFrontend: React, Next.js, Tailwind CSS, Accessibility\nBackend & Cloud: Node.js, PostgreSQL, Redis, Docker, AWS",
  experience:
    "Senior Software Engineer | Acme Cloud | 2023 – Present\n- Led checkout rewrite in Next.js, cutting LCP by 48% and lifting conversion by 6.2%.\n- Designed idempotent webhook pipeline processing 1.4M daily events at 99.98% uptime.\n\nSoftware Engineer | Northwind Apps | 2020 – 2023\n- Built internal design system adopted by 14 engineers, halving UI sprint cycle time.\n- Optimized PostgreSQL reporting queries from 4.2s p95 down to 190ms.",
  education: "B.S. in Computer Science | University of California, Davis | 2016 – 2020",
  projects:
    "Toolr — Browser Utility Suite\n- Built client-side utilities with Next.js static export and native Web APIs.",
  certifications: "AWS Certified Solutions Architect – Associate (2024)",
};

const TEMPLATES: { id: TemplateId; label: string; desc: string }[] = [
  { id: "ats", label: "ATS Classic", desc: "Single-column, highest parser accuracy" },
  { id: "modern", label: "Modern Two-Column", desc: "Sidebar skills + main timeline" },
  { id: "minimal", label: "Minimal Executive", desc: "Clean typography & generous spacing" },
  { id: "tech", label: "Tech Compact", desc: "Dense 1-page engineering layout" },
  { id: "accent", label: "Emerald Accent", desc: "Subtle color header band" },
  { id: "academic", label: "Academic CV", desc: "Serif layout for research & faculty" },
];

function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderLines(block: string) {
  return block
    .split("\n")
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((line) => {
      if (line.startsWith("- ") || line.startsWith("• ")) {
        return `<li>${escapeHtml(line.slice(2))}</li>`;
      }
      if (line.includes("|")) {
        return `<p class="entry-head">${escapeHtml(line)}</p>`;
      }
      return `<p>${escapeHtml(line)}</p>`;
    })
    .join("")
    .replace(/(<li>[\s\S]*?<\/li>)+/g, (m) => `<ul>${m}</ul>`);
}

function buildPrintableHtml(d: ResumeData, tpl: TemplateId, accent: string) {
  const font =
    tpl === "academic"
      ? 'Georgia, "Times New Roman", serif'
      : 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const contact = [d.email, d.phone, d.location, d.website].filter(Boolean).map(escapeHtml).join("  •  ");
  const isTwoCol = tpl === "modern";
  const isCompact = tpl === "tech";
  const isAccent = tpl === "accent";

  const mainSections = [
    d.summary && `<section><h2>Summary</h2><p>${escapeHtml(d.summary)}</p></section>`,
    d.experience && `<section><h2>Experience</h2>${renderLines(d.experience)}</section>`,
    d.projects && `<section><h2>Projects</h2>${renderLines(d.projects)}</section>`,
    !isTwoCol && d.skills && `<section><h2>Skills</h2>${renderLines(d.skills)}</section>`,
    !isTwoCol && d.education && `<section><h2>Education</h2>${renderLines(d.education)}</section>`,
    !isTwoCol && d.certifications && `<section><h2>Certifications</h2>${renderLines(d.certifications)}</section>`,
  ]
    .filter(Boolean)
    .join("");

  const sideSections = isTwoCol
    ? `<aside>
        ${d.skills ? `<section><h2>Skills</h2>${renderLines(d.skills)}</section>` : ""}
        ${d.education ? `<section><h2>Education</h2>${renderLines(d.education)}</section>` : ""}
        ${d.certifications ? `<section><h2>Certifications</h2>${renderLines(d.certifications)}</section>` : ""}
      </aside>`
    : "";

  return `<!doctype html><html><head><meta charset="utf-8"/><title>${escapeHtml(d.name)} - Resume</title>
  <style>
    @page { margin: ${isCompact ? "0.4in" : "0.55in"}; size: letter; }
    * { box-sizing: border-box; }
    body { font-family: ${font}; color: #18181b; margin: 0; font-size: ${isCompact ? "10px" : "11px"}; line-height: ${isCompact ? "1.35" : "1.48"}; background: #fff; }
    header { ${isAccent ? `background:${accent};color:#fff;padding:20px 24px;border-radius:6px;margin-bottom:16px;` : `border-bottom:${tpl === "minimal" ? "1px solid #d4d4d8" : `2px solid ${accent}`};padding-bottom:10px;margin-bottom:14px;`} }
    h1 { margin: 0; font-size: ${isCompact ? "22px" : "26px"}; letter-spacing: -0.02em; }
    .headline { margin: 2px 0 6px; font-size: 12px; font-weight: 600; ${isAccent ? "color:#ecfdf5;" : `color:${accent};`} }
    .contact { font-size: 10px; ${isAccent ? "color:#f4f4f5;" : "color:#52525b;"} }
    .grid { display: ${isTwoCol ? "grid" : "block"}; grid-template-columns: 205px 1fr; gap: 20px; }
    aside { background: #f4f4f5; padding: 12px 14px; border-radius: 6px; }
    section { margin-bottom: ${isCompact ? "10px" : "14px"}; }
    h2 { font-size: 10px; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 6px; padding-bottom: 3px; border-bottom: 1px solid #e4e4e7; color: ${accent}; }
    p { margin: 3px 0; }
    .entry-head { font-weight: 700; margin-top: 8px; color: #09090b; }
    ul { margin: 3px 0 6px 16px; padding: 0; }
    li { margin-bottom: 2px; }
  </style></head><body>
  <header><h1>${escapeHtml(d.name)}</h1><div class="headline">${escapeHtml(d.headline)}</div><div class="contact">${contact}</div></header>
  <div class="grid">${isTwoCol ? sideSections + `<main>${mainSections}</main>` : mainSections}</div>
  </body></html>`;
}

export default function ResumeBuilder() {
  const [data, setData] = useState<ResumeData>(() => {
    if (typeof window === "undefined") return DEFAULT_DATA;
    try {
      const saved = localStorage.getItem(KEY);
      return saved ? { ...DEFAULT_DATA, ...(JSON.parse(saved) as Partial<ResumeData>) } : DEFAULT_DATA;
    } catch {
      return DEFAULT_DATA;
    }
  });
  const [template, setTemplate] = useState<TemplateId>("ats");
  const [accent, setAccent] = useState("#059669");
  const importRef = useRef<HTMLInputElement>(null);

  const update = (field: keyof ResumeData, value: string) => {
    setData((prev) => {
      const next = { ...prev, [field]: value };
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  };

  const html = buildPrintableHtml(data, template, accent);

  const printPdf = () => {
    printSafeHtml(`${data.name} - Resume`, html, true);
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${data.name.toLowerCase().replace(/\s+/g, "-") || "resume"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = async (f: File | undefined) => {
    if (!f) return;
    try {
      const parsed = JSON.parse(await f.text()) as Partial<ResumeData>;
      const merged = { ...DEFAULT_DATA, ...parsed };
      setData(merged);
      localStorage.setItem(KEY, JSON.stringify(merged));
    } catch {
      /* ignore invalid JSON */
    }
  };

  const reset = () => {
    setData(DEFAULT_DATA);
    localStorage.setItem(KEY, JSON.stringify(DEFAULT_DATA));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-3">
        <div className="flex flex-wrap gap-1.5">
          {TEMPLATES.map((t) => (
            <button
              key={t.id}
              onClick={() => setTemplate(t.id)}
              title={t.desc}
              className={`rounded-lg px-2.5 py-1.5 text-xs ${template === t.id ? "bg-emerald-600 dark:bg-emerald-500 font-semibold text-white dark:text-zinc-950" : "border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400 ml-1">
          Accent
          <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="h-7 w-8 cursor-pointer rounded border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950" />
        </label>
        <div className="ml-auto flex flex-wrap gap-2">
          <button onClick={() => importRef.current?.click()} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
            <Upload className="h-3.5 w-3.5" /> Import JSON
          </button>
          <input ref={importRef} type="file" accept=".json" className="hidden" onChange={(e) => importJson(e.target.files?.[0])} />
          <button onClick={exportJson} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
            <Download className="h-3.5 w-3.5" /> Save JSON
          </button>
          <button onClick={reset} className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800">
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </button>
          <button onClick={printPdf} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-950 hover:bg-emerald-500 dark:hover:bg-emerald-400">
            <Printer className="h-3.5 w-3.5" /> Print / Save PDF
          </button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <div className="space-y-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {(
              [
                ["name", "Full Name"],
                ["headline", "Target Role / Headline"],
                ["email", "Email"],
                ["phone", "Phone"],
                ["location", "City, State / Country"],
                ["website", "LinkedIn / GitHub / Portfolio"],
              ] as const
            ).map(([field, label]) => (
              <label key={field} className="space-y-1 text-[11px] text-zinc-600 dark:text-zinc-400">
                {label}
                <input
                  value={data[field]}
                  onChange={(e) => update(field, e.target.value)}
                  className="w-full rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500/60"
                />
              </label>
            ))}
          </div>
          {(
            [
              ["summary", "Professional Summary", "h-20"],
              ["experience", "Experience (Use | for header lines and - for bullets)", "h-36"],
              ["skills", "Skills", "h-20"],
              ["projects", "Projects", "h-20"],
              ["education", "Education", "h-16"],
              ["certifications", "Certifications / Awards", "h-14"],
            ] as const
          ).map(([field, label, height]) => (
            <label key={field} className="block space-y-1 text-[11px] text-zinc-600 dark:text-zinc-400">
              {label}
              <textarea
                value={data[field]}
                onChange={(e) => update(field, e.target.value)}
                className={`${height} w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2.5 text-xs text-zinc-900 dark:text-zinc-100 outline-none focus:border-emerald-500/60`}
              />
            </label>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white">
          <iframe title="Resume Live Preview" srcDoc={html} sandbox="" className="h-[760px] w-full bg-white" />
        </div>
      </div>
    </div>
  );
}
