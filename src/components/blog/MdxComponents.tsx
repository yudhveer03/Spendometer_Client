import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Info, Lightbulb, AlertTriangle } from "lucide-react";
import { AdSlot } from "@/components/monetization/AdSlot";
import { getCalculatorBySlug } from "@/lib/calculators/registry";

function sanitizeHref(href?: string): string {
  if (!href) return "#";
  if (href.startsWith("/") || href.startsWith("#")) return href;
  try {
    const parsed = new URL(href);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
    return "#";
  }
  return "#";
}

function Callout({
  title,
  tone = "info",
  children,
}: {
  title?: string;
  tone?: "tip" | "info" | "warning";
  children: ReactNode;
}) {
  const styles = {
    tip: {
      box: "border-emerald-200 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/30",
      icon: (
        <Lightbulb
          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
          aria-hidden="true"
        />
      ),
      title: "text-emerald-900 dark:text-emerald-200",
    },
    info: {
      box: "border-sky-200 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/30",
      icon: (
        <Info
          className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-400"
          aria-hidden="true"
        />
      ),
      title: "text-sky-900 dark:text-sky-200",
    },
    warning: {
      box: "border-amber-200 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/30",
      icon: (
        <AlertTriangle
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
          aria-hidden="true"
        />
      ),
      title: "text-amber-900 dark:text-amber-200",
    },
  }[tone];

  return (
    <aside className={`my-6 rounded-xl border p-4 ${styles.box}`}>
      <div className="flex items-start gap-2.5">
        {styles.icon}
        <div className="space-y-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {title ? <p className={`font-bold ${styles.title}`}>{title}</p> : null}
          <div>{children}</div>
        </div>
      </div>
    </aside>
  );
}

function CalculatorCta({
  slug,
  label,
  description,
}: {
  slug: string;
  label?: string;
  description?: string;
}) {
  const calc = getCalculatorBySlug(slug);
  const href = calc ? `/calculators/${calc.slug}` : "/calculators";
  const title = label || calc?.title || "Open Spendometer Calculator";
  const summary = description || calc?.summary || "Run your own numbers with Indian formatting.";

  return (
    <div className="my-6 rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50/80 to-teal-50/50 p-5 dark:border-emerald-900/60 dark:from-emerald-950/40 dark:to-slate-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Tool
          </span>
          <p className="text-base font-bold text-slate-900 dark:text-white">{title}</p>
          <p className="text-sm text-slate-600 dark:text-slate-300">{summary}</p>
        </div>
        <Link
          href={href}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Try Calculator
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}

export const mdxComponents = {
  // Never emit a second H1 inside MDX body; keep single H1 in the page header.
  h1: ({ children }: { children?: ReactNode }) => (
    <h2 className="mt-9 mb-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
      {children}
    </h2>
  ),
  h2: ({ children }: { children?: ReactNode }) => (
    <h2 className="mt-9 mb-3 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
      {children}
    </h2>
  ),
  h3: ({ children }: { children?: ReactNode }) => (
    <h3 className="mt-6 mb-2 text-lg font-bold text-slate-900 dark:text-white">{children}</h3>
  ),
  p: ({ children }: { children?: ReactNode }) => (
    <p className="my-4 text-base leading-relaxed text-slate-700 dark:text-slate-300">{children}</p>
  ),
  ul: ({ children }: { children?: ReactNode }) => (
    <ul className="my-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">
      {children}
    </ul>
  ),
  ol: ({ children }: { children?: ReactNode }) => (
    <ol className="my-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">
      {children}
    </ol>
  ),
  li: ({ children }: { children?: ReactNode }) => <li className="pl-1">{children}</li>,
  blockquote: ({ children }: { children?: ReactNode }) => (
    <blockquote className="my-5 border-l-4 border-emerald-500 bg-slate-50 py-2 pr-4 pl-4 text-sm italic text-slate-700 dark:bg-slate-900 dark:text-slate-300">
      {children}
    </blockquote>
  ),
  strong: ({ children }: { children?: ReactNode }) => (
    <strong className="font-semibold text-slate-900 dark:text-white">{children}</strong>
  ),
  code: ({ children }: { children?: ReactNode }) => (
    <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm text-emerald-800 dark:bg-slate-800 dark:text-emerald-300">
      {children}
    </code>
  ),
  hr: () => <hr className="my-8 border-slate-200 dark:border-slate-800" />,
  a: ({ href, children }: { href?: string; children?: ReactNode }) => {
    const safeHref = sanitizeHref(href);
    if (safeHref.startsWith("/") || safeHref.startsWith("#")) {
      return (
        <Link
          href={safeHref}
          className="font-semibold text-emerald-700 underline decoration-emerald-500/40 underline-offset-2 transition hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
        >
          {children}
        </Link>
      );
    }
    return (
      <a
        href={safeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-emerald-700 underline decoration-emerald-500/40 underline-offset-2 transition hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
      >
        {children}
      </a>
    );
  },
  table: ({ children }: { children?: ReactNode }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }: { children?: ReactNode }) => (
    <thead className="bg-slate-50 text-xs font-semibold text-slate-700 uppercase dark:bg-slate-950 dark:text-slate-300">
      {children}
    </thead>
  ),
  tbody: ({ children }: { children?: ReactNode }) => (
    <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
      {children}
    </tbody>
  ),
  tr: ({ children }: { children?: ReactNode }) => (
    <tr className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">{children}</tr>
  ),
  th: ({ children }: { children?: ReactNode }) => <th className="px-4 py-3">{children}</th>,
  td: ({ children }: { children?: ReactNode }) => (
    <td className="px-4 py-2.5 text-slate-700 dark:text-slate-300">{children}</td>
  ),
  Callout,
  CalculatorCta,
  AdSlot,
};
