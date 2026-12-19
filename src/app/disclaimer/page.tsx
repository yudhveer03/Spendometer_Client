import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Financial & Editorial Disclaimer",
  description:
    "Important disclaimer: Spendometer calculators provide mathematical estimates only and do not constitute financial, tax, legal, or investment advice.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Financial Disclaimer", path: "/disclaimer" },
  ];

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
          Important Notice
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Financial &amp; Automobile Disclaimer
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Last updated: December 19, 2026
        </p>
      </header>

      <div className="space-y-8 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Estimates Only — Not Financial, Tax, or Investment Advice
          </h2>
          <p>
            All calculators, charts, amortization schedules, worked examples, and blog articles on
            Spendometer are provided strictly for{" "}
            <strong>educational and informational purposes</strong>. Nothing on this website
            constitutes personalized financial advice, investment recommendations, tax planning
            counsel, or a credit offer.
          </p>
          <p>
            Spendometer is not a SEBI-registered investment advisor, RBI-regulated bank/NBFC, or
            licensed tax practitioner. Before applying for a loan, redeeming mutual funds, or
            purchasing a vehicle, verify exact terms and consult a qualified professional.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Why Actual Figures May Differ
          </h2>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Loans &amp; EMIs:</strong> Lenders may apply broken-period interest,
              processing fees, GST on fees, stamp duty, or floating-rate resets not modeled in
              standard EMI formulas.
            </li>
            <li>
              <strong>Mutual Fund SIPs:</strong> Market-linked returns fluctuate daily and are never
              guaranteed. Exit loads, expense ratios, and capital gains tax laws affect net realized
              wealth.
            </li>
            <li>
              <strong>FDs &amp; RDs:</strong> Bank TDS deductions, premature withdrawal penalties,
              and senior citizen rate revisions depend on individual bank rules and Income Tax Act
              thresholds.
            </li>
            <li>
              <strong>Automobile &amp; EV Comparisons:</strong> Fuel prices, state electricity
              tariffs, RTO waivers, real-world traffic mileage, insurance IDVs, and resale values
              vary by city and driving habits.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Advertising &amp; Affiliate Disclosure
          </h2>
          <p>
            Spendometer is free to use and may display clearly labeled advertising (including Google
            AdSense) and partner affiliate links. Clicking a partner link and applying for or buying
            a financial or automotive product may earn Spendometer a commission at no extra cost to
            you, without influencing our calculator math or content. Questions can be sent via our{" "}
            <Link
              href="/contact"
              className="font-semibold text-emerald-700 underline dark:text-emerald-400"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </div>
    </article>
  );
}
