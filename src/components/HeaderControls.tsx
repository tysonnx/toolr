"use client";

import Link from "next/link";

const LINKS = [
  { href: "/#wheel", label: "Wheel" },
  { href: "/#highlights", label: "Highlights" },
  { href: "/#toolkit", label: "Toolkit" },
  { href: "/#privacy", label: "Privacy" },
  { href: "/#faq", label: "FAQ" },
];

export default function HeaderControls() {
  return (
    <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#475569] no-underline transition hover:bg-indigo-500/[0.08] hover:text-[#0F172A] dark:text-[#94A0B8] dark:hover:bg-indigo-500/[0.14] dark:hover:text-[#F3F5F8]"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
