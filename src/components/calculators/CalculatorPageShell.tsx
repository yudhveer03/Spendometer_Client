import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronDown,
  HelpCircle,
  Lightbulb,
  FunctionSquare,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/monetization/AdSlot";
import { AffiliateBox } from "@/components/monetization/AffiliateBox";
import { JsonLd } from "@/components/seo/JsonLd";
import { CalculatorRenderer } from "@/components/calculators/CalculatorRenderer";
import { getBlogPostsBySlugs } from "@/lib/blog/mdx";
import { getCalculatorBySlug, type CalculatorDefinition } from "@/lib/calculators/registry";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/seo/jsonld";

interface CalculatorPageShellProps {
  calculator: CalculatorDefinition;
}

export function CalculatorPageShell({ calculator }: CalculatorPageShellProps) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Calculators", path: "/calculators" },
    { name: calculator.shortTitle, path: `/calculators/${calculator.slug}` },
  ];

  const relatedCalculators = calculator.relatedCalculatorSlugs
    .map((slug) => getCalculatorBySlug(slug))
    .filter((item): item is CalculatorDefinition => Boolean(item));

  const relatedPosts = getBlogPostsBySlugs(calculator.relatedBlogSlugs);

  return (
    <article className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildFaqJsonLd(calculator.faqs)} />

      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8">
        <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          {calculator.category}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {calculator.title}
        </h1>
        <p className="mt-2.5 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {calculator.summary}
        </p>
      </header>

      <CalculatorRenderer slug={calculator.slug} />

      <p
        role="note"
        className="mt-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400"
      >
        <strong>Disclaimer:</strong> Figures shown above are mathematical estimates for educational
        planning only and do not constitute financial, tax, or investment advice. Actual bank rates,
        fees, and market returns may vary.{" "}
        <Link
          href="/disclaimer"
          className="font-semibold text-emerald-700 underline dark:text-emerald-400"
        >
          Read full disclaimer
        </Link>
        .
      </p>

      <AdSlot slotId={`${calculator.slug}-below`} format="horizontal" />

      <AffiliateBox
        title={calculator.affiliate.title}
        description={calculator.affiliate.description}
        ctaLabel={calculator.affiliate.ctaLabel}
        href={calculator.affiliate.href}
        partnerName={calculator.affiliate.partnerName}
        badge={calculator.affiliate.badge}
      />

      <div className="mt-10 space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <Lightbulb className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Worked Example</h2>
          </div>
          <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
            {calculator.workedExample.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {calculator.workedExample.scenario}
          </p>
          <ol className="mt-4 list-inside list-decimal space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
            {calculator.workedExample.steps.map((step) => (
              <li key={step} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-4 rounded-xl bg-emerald-50/80 p-3.5 text-sm font-medium text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
            {calculator.workedExample.conclusion}
          </p>
        </section>

        <details className="group rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-semibold text-slate-900 select-none hover:text-emerald-700 sm:px-6 dark:text-white dark:hover:text-emerald-400 [&::-webkit-details-marker]:hidden">
            <span className="flex items-center gap-2">
              <FunctionSquare
                className="h-4 w-4 text-emerald-700 dark:text-emerald-400"
                aria-hidden="true"
              />
              <span>View calculation formula &amp; details</span>
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 group-open:rotate-180 dark:text-slate-400"
              aria-hidden="true"
            />
          </summary>
          <div className="border-t border-slate-200 px-5 pt-4 pb-6 sm:px-6 dark:border-slate-800">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">How It Works</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {calculator.formula.explanation}
            </p>
            <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-emerald-300">
              {calculator.formula.expression}
            </div>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {calculator.formula.variables.map((variable) => (
                <li key={variable.symbol} className="flex gap-2">
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {variable.symbol}:
                  </span>
                  <span>{variable.meaning}</span>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>

      <AdSlot slotId={`${calculator.slug}-mid`} format="in-article" />

      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center gap-2">
          <HelpCircle
            className="h-5 w-5 text-emerald-600 dark:text-emerald-400"
            aria-hidden="true"
          />
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {calculator.faqs.map((faq) => (
            <div key={faq.question} className="py-4 first:pt-0 last:pb-0">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                {faq.question}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {relatedCalculators.length > 0 ? (
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Related Calculators
            </h2>
            <Link
              href="/calculators"
              className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              View all
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedCalculators.map((rel) => (
              <Link
                key={rel.slug}
                href={`/calculators/${rel.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
              >
                <div>
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {rel.category}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{rel.summary}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                  Open Calculator
                  <ArrowRight
                    className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
      {relatedPosts.length > 0 ? (
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Related Guides &amp; Articles
            </h2>
            <Link
              href="/blog"
              className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Visit blog
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
              >
                <div>
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    {post.category} · {post.readingTimeMinutes} min read
                  </span>
                  <h3 className="mt-1 text-base font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                    {post.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Read Guide
                  <ArrowRight
                    className="h-3.5 w-3.5 transition group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
