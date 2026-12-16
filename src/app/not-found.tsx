import Link from "next/link";
import { Calculator, Home, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <span className="rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-800 uppercase dark:bg-emerald-950 dark:text-emerald-300">
        404 — Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
        We couldn&apos;t find that calculator or page
      </h1>
      <p className="mt-3 max-w-lg text-base text-slate-600 dark:text-slate-400">
        The link may have moved or been mistyped. Explore our Indian finance and automobile
        calculators or head back to the home page.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Link>
        <Link
          href="/calculators"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <Calculator className="h-4 w-4" aria-hidden="true" />
          All Calculators
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
        >
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          Read Blog
        </Link>
      </div>
    </section>
  );
}
