"use client";
import { useState } from "react";
import { Copy, Check, Printer } from "lucide-react";
import { escapeHtml, printSafeHtml } from "@/lib/safeHtml";

interface RoleTemplate {
  id: string;
  role: string;
  level: string;
  summary: string;
  skills: string;
  bullets: string[];
}

const TEMPLATES: RoleTemplate[] = [
  {
    id: "swe",
    role: "Software Engineer",
    level: "Mid / Senior",
    summary: "Full-stack engineer delivering reliable web services, clean APIs, and measurable performance improvements across modern cloud stacks.",
    skills: "TypeScript, React, Next.js, Node.js, Python, PostgreSQL, Redis, Docker, AWS, CI/CD",
    bullets: [
      "Reduced API p95 latency from 620ms to 110ms by introducing Redis caching and composite DB indexes.",
      "Architected CI/CD preview environments, cutting release rollback incidents by 75%.",
      "Shipped self-serve billing portal used by 12,000+ SMB customers with 99.97% uptime.",
    ],
  },
  {
    id: "pm",
    role: "Product Manager",
    level: "Mid / Lead",
    summary: "Data-driven Product Manager specializing in SaaS onboarding, experimentation, and cross-functional GTM execution.",
    skills: "Roadmapping, SQL, Amplitude, Mixpanel, A/B Testing, PRDs, User Research, Pricing",
    bullets: [
      "Increased 30-day activation rate by 19% after shipping guided onboarding experiments.",
      "Prioritized enterprise SSO and audit logs, unlocking $1.8M in ARR expansion.",
      "Partnered with design and engineering to reduce time-to-value from 6 days to 18 minutes.",
    ],
  },
  {
    id: "data",
    role: "Data Analyst",
    level: "Junior / Mid",
    summary: "Analytical problem-solver turning messy operational data into clear executive dashboards, forecasts, and revenue insights.",
    skills: "SQL, Python (pandas), dbt, Tableau, Power BI, Looker, Excel, Statistics, A/B Testing",
    bullets: [
      "Built automated weekly KPI pipeline in dbt + Looker saving analysts 14 hours per week.",
      "Identified $420K/year in churn-risk cohorts through logistic regression modeling.",
      "Designed executive revenue dashboard tracking ARR, NRR, CAC payback, and LTV.",
    ],
  },
  {
    id: "design",
    role: "Product / UI Designer",
    level: "Mid / Senior",
    summary: "Human-centered product designer crafting accessible design systems, flows, and prototypes that convert.",
    skills: "Figma, Design Systems, Prototyping, Accessibility (WCAG), UX Research, HTML/CSS",
    bullets: [
      "Created accessible Figma + code token system adopted across 4 web and mobile apps.",
      "Redesigned checkout flow following 22 usability tests, lowering abandonment by 14%.",
      "Improved WCAG contrast compliance to AA/AAA across 60+ core screens.",
    ],
  },
  {
    id: "mkt",
    role: "Growth & Marketing",
    level: "Mid",
    summary: "Full-funnel marketer scaling organic search, paid acquisition, and lifecycle retention with tight CAC discipline.",
    skills: "SEO, Google Ads, Meta Ads, GA4, HubSpot, Copywriting, CRO, Email Automation",
    bullets: [
      "Grew organic blog signups 3.1x in 9 months through programmatic SEO topic clusters.",
      "Scaled paid search budget from $15K to $80K/mo while lowering CAC by 22%.",
      "Built lifecycle email sequences lifting trial-to-paid conversion from 4.8% to 7.4%.",
    ],
  },
  {
    id: "grad",
    role: "Fresh Graduate / Intern",
    level: "Entry Level",
    summary: "Detail-oriented Computer Science graduate eager to contribute to production software, testing, and collaborative product teams.",
    skills: "JavaScript, TypeScript, Python, Java, Git, SQL, React, Data Structures, REST APIs",
    bullets: [
      "Built full-stack campus marketplace serving 450+ student listings using React and Postgres.",
      "Authored 90+ automated unit and integration tests improving repo coverage from 52% to 88%.",
      "Collaborated in Agile team of 5 to ship capstone accessibility checker 2 weeks ahead of schedule.",
    ],
  },
  {
    id: "finance",
    role: "Financial Analyst",
    level: "Mid",
    summary: "FP&A analyst experienced in 3-statement modeling, variance analysis, board reporting, and unit economics.",
    skills: "Financial Modeling, Excel (VBA/Power Query), SQL, NetSuite, Budgeting, Forecasting",
    bullets: [
      "Owned rolling 18-month cash-flow forecast within ±2% variance across 6 consecutive quarters.",
      "Automated monthly close variance pack, cutting executive reporting lag from 7 to 2 days.",
      "Evaluated SaaS pricing tiers driving a 4.5-point gross margin uplift.",
    ],
  },
  {
    id: "nurse",
    role: "Registered Nurse (RN)",
    level: "Clinical",
    summary: "Compassionate RN with 4+ years in acute care focused on patient safety, rapid triage, and multidisciplinary coordination.",
    skills: "Patient Assessment, Epic EHR, IV Therapy, BLS/ACLS, Medication Admin, Care Planning",
    bullets: [
      "Managed care for 5–6 acute telemetry patients per shift with 98% medication accuracy score.",
      "Mentored 8 new graduate nurses during 12-week clinical preceptorship rotations.",
      "Participated in unit fall-prevention protocol reducing incidents by 31% year over year.",
    ],
  },
];

export default function ResumeTemplateGallery() {
  const [selected, setSelected] = useState(TEMPLATES[0]);
  const [copied, setCopied] = useState(false);

  const asText = `${selected.role} (${selected.level})\n\nSUMMARY\n${selected.summary}\n\nSKILLS\n${selected.skills}\n\nEXPERIENCE HIGHLIGHTS\n${selected.bullets.map((b) => `- ${b}`).join("\n")}`;

  const copy = async () => {
    await navigator.clipboard.writeText(asText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const printTemplate = () => {
    printSafeHtml(
      `${selected.role} Resume Template`,
      `<div style="font-family:sans-serif;padding:42px;color:#111;line-height:1.5">
      <h1 style="margin:0;color:#059669">${escapeHtml(selected.role)}</h1><p style="color:#555;margin-top:2px">${escapeHtml(selected.level)} Resume Starter</p><hr/>
      <h3>Summary</h3><p>${escapeHtml(selected.summary)}</p><h3>Skills</h3><p>${escapeHtml(selected.skills)}</p>
      <h3>Sample Impact Bullets</h3><ul>${selected.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>
    </div>`
    );
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
      <div className="space-y-2">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            onClick={() => setSelected(t)}
            className={`w-full rounded-xl border p-3.5 text-left transition ${selected.id === t.id ? "border-emerald-500 bg-emerald-500/10" : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700"}`}
          >
            <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{t.role}</p>
            <p className="text-[11px] text-zinc-500">{t.level}</p>
          </button>
        ))}
      </div>
      <div className="space-y-4 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-zinc-900 dark:text-zinc-100">{selected.role}</h2>
            <p className="text-xs text-emerald-600 dark:text-emerald-400">{selected.level} Template Starter</p>
          </div>
          <div className="flex gap-2">
            <button onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-1.5 text-xs text-zinc-800 dark:text-zinc-200">
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />} Copy Text
            </button>
            <button onClick={printTemplate} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-3.5 py-1.5 text-xs font-semibold text-white dark:text-zinc-950">
              <Printer className="h-3.5 w-3.5" /> Print / PDF
            </button>
          </div>
        </div>
        <div className="space-y-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Summary</p>
            <p className="mt-1">{selected.summary}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Skills</p>
            <p className="mt-1 font-mono text-[11px] text-zinc-700 dark:text-zinc-300">{selected.skills}</p>
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Sample Impact Bullets</p>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-4">
              {selected.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
