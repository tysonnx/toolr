import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { TOOLS } from "@/config/tools";
import CommandPalette from "@/components/CommandPalette";
import GlobalPaste from "@/components/GlobalPaste";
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
  description: "Browser-based utilities for resumes, documents, media, finance, and code.",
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
    description: "Browser-based utilities for resumes, documents, media, finance, and code.",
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
      <body className="flex min-h-full flex-col bg-[#fafafa] font-sans text-[#18181b] antialiased dark:bg-[#0b0b0e] dark:text-[#f4f4f5]">
        <header className="sticky top-0 z-40 h-16 border-b border-zinc-200/80 bg-[#fafafa]/85 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#0b0b0e]/85">
          <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2 text-lg font-semibold tracking-tight text-zinc-900 no-underline dark:text-zinc-100"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <span>toolr</span>
            </Link>

            <div className="flex min-w-0 flex-1 justify-center">
              <CommandPalette />
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <ZairaNavButton />
              <ThemeToggle />
              <span className="hidden shrink-0 rounded-full border border-zinc-200 bg-white px-2.5 py-1 font-mono text-xs text-zinc-500 xl:inline-block dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-400">
                {TOOLS.length} tools
              </span>
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-3 py-5 sm:px-6 sm:py-6">
          {children}
        </main>

        <footer className="border-t border-zinc-200/80 py-6 text-center text-sm text-zinc-500 dark:border-white/[0.06] dark:text-zinc-400">
          toolr · Runs locally in your browser
        </footer>

        <GlobalPaste />
        <ZairaDrawer />
      </body>
    </html>
  );
}
