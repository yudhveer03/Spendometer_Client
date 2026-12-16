import Link from "next/link";
import { ArrowRight, Calculator, ShieldCheck, IndianRupee, BookOpen } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { AdSlot } from "@/components/monetization/AdSlot";
import { AffiliateBox } from "@/components/monetization/AffiliateBox";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllBlogPosts } from "@/lib/blog/mdx";
import { getCalculatorsByCategory } from "@/lib/calculators/registry";
import { publicEnv } from "@/lib/config/env";
import { buildWebsiteJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Spendometer — Finance & Automobile Calculators for India",
  absoluteTitle: true,
  description:
    "Free, fast Indian personal finance and automobile calculators for Car & Bike Loan EMI, SIP, FD, RD, EV vs Petrol comparison, and vehicle running costs.",
  path: "/",
  keywords: [
    "spendometer",
    "indian finance calculators",
    "car loan emi calculator india",
    "sip calculator india",
    "ev vs petrol calculator",
  ],
});

export default function Home() {
  const groups = getCalculatorsByCategory();
  const latestPosts = getAllBlogPosts().slice(0, 3);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <JsonLd data={buildWebsiteJsonLd()} />

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-12 dark:border-slate-800 dark:bg-slate-900">
        <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          Built for India (₹ · Lakh / Crore)
        </span>
        <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-white">
          Smarter Finance &amp; Automobile Decisions with Spendometer
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
          Instant, transparent Indian calculators for Car &amp; Bike EMIs, SIP wealth creation,
          Fixed &amp; Recurring Deposits, EV vs Petrol break-even, and daily running costs—complete
          with formulas, worked examples, and zero sign-ups.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/calculators"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            Explore All Calculators
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Read Finance &amp; Auto Guides
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-100 pt-6 sm:grid-cols-3 dark:border-slate-800">
          <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
            <IndianRupee
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Indian ₹ Formatting</p>
              <p>Clear Lakh and Crore grouping aligned with Indian banking standards.</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">
                100% Client-Side Privacy
              </p>
              <p>Your salary, loan, or fuel figures never leave your browser.</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
            <Calculator
              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Transparent Math</p>
              <p>Every tool explains its formula, assumptions, and worked example.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 space-y-8" aria-label="Calculators by Category">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Finance &amp; Automobile Calculators
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              10 specialized Indian calculators organized across Loans, Investments, and Vehicles.
            </p>
          </div>
          <Link
            href="/calculators"
            className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
          >
            View all calculators
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {groups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-xs font-bold tracking-wider text-emerald-700 uppercase dark:text-emerald-400">
                {group.category}
              </h3>
              <ul className="mt-4 space-y-3">
                {group.calculators.map((calc) => (
                  <li key={calc.slug}>
                    <Link
                      href={`/calculators/${calc.slug}`}
                      className="group flex items-start justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition hover:border-emerald-500 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-emerald-500 dark:hover:bg-slate-950"
                    >
                      <div>
                        <div className="flex items-center gap-2 font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                          <Calculator
                            className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{calc.shortTitle}</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                          {calc.summary}
                        </p>
                      </div>
                      <ArrowRight
                        className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-600"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <AdSlot slotId="home-leaderboard" format="horizontal" />

      <AffiliateBox
        title="Compare Low-Interest Car & Bike Loans in India"
        description="Check zero-foreclosure and low processing fee offers from leading Indian banks before finalizing your dealership loan."
        ctaLabel="Compare Loan Rates"
        href={publicEnv.affiliateAutoLoanUrl}
        partnerName="Featured Auto Finance Partner"
        badge="Partner Offer"
      />

      {latestPosts.length > 0 ? (
        <section className="mt-12 space-y-6" aria-label="Latest Guides from the Blog">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                Latest Finance &amp; Auto Guides
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Practical Indian buyer and investor walkthroughs linked to our calculators.
              </p>
            </div>
            <Link
              href="/blog"
              className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              Read all guides
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
