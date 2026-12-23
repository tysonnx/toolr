import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import CommandPalette from "@/components/CommandPalette";
import GlobalPaste from "@/components/GlobalPaste";
import HeaderControls from "@/components/HeaderControls";
import RadialWheel from "@/components/RadialWheel";
import ThemeToggle from "@/components/ThemeToggle";
import ZairaDrawer from "@/components/ZairaDrawer";
import ZairaNavButton from "@/components/ZairaNavButton";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Toolr",
  description: "Every file task. One smart dial. Free local-first utilities.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Toolr",
    description: "Every file task. One smart dial. Free local-first utilities.",
    type: "website",
    siteName: "Toolr",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem("toolr:theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    var isDark = saved ? saved === "dark" : prefersDark;
    if (isDark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-[#F8F9FC] font-sans text-[#0F172A] antialiased dark:bg-[#0B0D12] dark:text-[#F3F5F8]">
        <header className="glass-surface sticky top-0 z-40 h-16 border-b">
          <div className="mx-auto flex h-full max-w-[1160px] items-center justify-between gap-3 px-4 sm:px-6">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-[#0F172A] no-underline dark:text-[#F3F5F8]"
            >
              <span className="accent-dot h-2.5 w-2.5 rounded-full" />
              <span>toolr</span>
            </Link>

            <HeaderControls />

            <div className="flex shrink-0 items-center gap-2">
              <CommandPalette />
              <ZairaNavButton />
              <ThemeToggle />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1160px] flex-1 px-4 py-8 sm:px-6">
          {children}
        </main>

        <footer className="border-t border-[#E2E8F0] py-10 dark:border-[#1F2633]">
          <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
            <div className="space-y-1">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-base font-bold tracking-tight text-[#0F172A] no-underline dark:text-[#F3F5F8]"
              >
                <span className="accent-dot h-2 w-2 rounded-full" />
                <span>toolr</span>
              </Link>
              <p className="text-xs text-[#475569] dark:text-[#94A0B8]">
                One dial for every file task. Free and local-first.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#475569] dark:text-[#94A0B8]">
              <Link href="/#wheel" className="no-underline hover:text-[#4F46E5] dark:hover:text-[#818CF8]">
                Wheel
              </Link>
              <Link href="/#highlights" className="no-underline hover:text-[#4F46E5] dark:hover:text-[#818CF8]">
                Highlights
              </Link>
              <Link href="/#toolkit" className="no-underline hover:text-[#4F46E5] dark:hover:text-[#818CF8]">
                Toolkit
              </Link>
              <Link href="/#privacy" className="no-underline hover:text-[#4F46E5] dark:hover:text-[#818CF8]">
                Privacy
              </Link>
              <Link href="/#faq" className="no-underline hover:text-[#4F46E5] dark:hover:text-[#818CF8]">
                FAQ
              </Link>
              <kbd className="rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 font-mono text-[0.72rem] text-[#475569] dark:border-[#1F2633] dark:bg-[#121620] dark:text-[#94A0B8]">
                Shift + Z
              </kbd>
            </div>
          </div>
        </footer>

        <GlobalPaste />
        <RadialWheel />
        <ZairaDrawer />
      </body>
    </html>
  );
}
