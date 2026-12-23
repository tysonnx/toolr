import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-md flex-col items-center justify-center gap-4 text-center">
      <span className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-xs text-zinc-500 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-400">
        404
      </span>
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
        Page not found
      </h1>
      <p className="text-sm text-zinc-500 dark:text-zinc-400">
        The requested route does not exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-medium text-zinc-700 no-underline transition hover:border-emerald-400/70 hover:text-zinc-900 dark:border-white/[0.08] dark:bg-[#131317] dark:text-zinc-200 dark:hover:border-emerald-500/50"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Toolr
      </Link>
    </div>
  );
}
