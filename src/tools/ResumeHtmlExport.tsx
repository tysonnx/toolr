"use client";
import { useState } from "react";
import { Download } from "lucide-react";
import { escapeHtml } from "@/lib/safeHtml";

export default function ResumeHtmlExport() {
  const [name, setName] = useState("Alex Rivera");
  const [role, setRole] = useState("Software Engineer");
  const [bio, setBio] = useState("Full-stack TypeScript engineer focused on performance, design systems, and privacy-first web apps.");
  const [experience, setExperience] = useState("Senior Engineer at Acme (2023–Present)\nSoftware Engineer at Northwind (2020–2023)");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  const safeName = escapeHtml(name);
  const safeRole = escapeHtml(role);
  const safeBio = escapeHtml(bio);
  const safeItems = experience
    .split("\n")
    .filter(Boolean)
    .map((l) => `<li>${escapeHtml(l)}</li>`)
    .join("");
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>${safeName} — ${safeRole}</title><style>body{font-family:system-ui,sans-serif;max-width:740px;margin:48px auto;padding:0 24px;line-height:1.6;background:${theme === "dark" ? "#09090b" : "#fff"};color:${theme === "dark" ? "#f4f4f5" : "#18181b"}}h1{margin:0;font-size:32px}h2{font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#10b981;border-bottom:1px solid ${theme === "dark" ? "#27272a" : "#e4e4e7"};padding-bottom:4px;margin-top:28px}</style></head><body><h1>${safeName}</h1><p style="color:#10b981;font-weight:600;margin:4px 0 16px">${safeRole}</p><p>${safeBio}</p><h2>Experience</h2><ul>${safeItems}</ul></body></html>`;

  const download = () => {
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name.toLowerCase().replace(/\s+/g, "-") || "resume"}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40 p-4 sm:grid-cols-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role" className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100" />
        <select value={theme} onChange={(e) => setTheme(e.target.value as "light" | "dark")} className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100">
          <option value="light">Clean White Theme</option>
          <option value="dark">Minimal Dark Theme</option>
        </select>
        <textarea value={bio} onChange={(e) => setBio(e.target.value)} className="h-20 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs text-zinc-900 dark:text-zinc-100 sm:col-span-3" />
        <textarea value={experience} onChange={(e) => setExperience(e.target.value)} className="h-24 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3 text-xs text-zinc-900 dark:text-zinc-100 sm:col-span-3" />
      </div>
      <div className="flex justify-end">
        <button onClick={download} className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 dark:bg-emerald-500 px-4 py-2 text-xs font-semibold text-white dark:text-zinc-950">
          <Download className="h-3.5 w-3.5" /> Download Single-File HTML Resume
        </button>
      </div>
      <iframe title="HTML Resume Preview" srcDoc={html} sandbox="" className="h-80 w-full rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white" />
    </div>
  );
}
