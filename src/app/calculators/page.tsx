import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/monetization/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { getCalculatorsByCategory } from "@/lib/calculators/registry";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "All Finance & Automobile Calculators for India",
  description:
    "Browse Spendometer's free Indian calculators for Car Loan EMI, Mutual Fund SIP, EV vs Petrol comparison, and personal finance planning.",
  path: "/calculators",
  keywords: [
    "finance calculators india",
    "automobile calculators india",
    "car loan emi",
    "sip calculator",
    "ev vs petrol calculator",
  ],
});

export default function CalculatorsIndexPage() {
  const groups = getCalculatorsByCategory();
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Calculators", path: "/calculators" },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Finance &amp; Automobile Calculators
        </h1>
        <p className="mt-2.5 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          Every Spendometer tool runs instantaneously in your browser with Indian Rupee (₹)
          lakh/crore formatting, worked examples, and clear formulas.
        </p>
      </header>

      <div className="space-y-10">
        {groups.map((group) => (
          <section key={group.category} aria-label={group.category}>
            <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
              {group.category}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.calculators.map((calc) => (
                <Link
                  key={calc.slug}
                  href={`/calculators/${calc.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:border-emerald-500 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-emerald-500"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
                      <Calculator className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                      {calc.shortTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {calc.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                    Calculate now
                    <ArrowRight
                      className="h-4 w-4 transition group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <AdSlot slotId="calculators-index-bottom" format="horizontal" />
    </div>
  );
}
