import Link from "next/link";
import { Calculator, ShieldCheck, BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getRequiredAboutIdentity, isValidEmailFormat } from "@/lib/config/site-env";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "About Spendometer",
  description:
    "Learn how Spendometer builds fast, transparent, client-side finance and automobile calculators tailored for Indian Rupee decisions.",
  path: "/about",
});

export default function AboutPage() {
  const identity = getRequiredAboutIdentity();
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ];

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          About Spendometer
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Spendometer is an independent Indian personal finance and automobile calculator resource
          built to make loan, investment, and vehicle ownership math transparent and instant.
        </p>
      </header>

      <div className="space-y-8 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Why We Built Spendometer
          </h2>
          <p>
            Most Indian loan and vehicle calculators hide behind aggressive lead-generation popups,
            use confusing generic dollar examples, or bury key numbers like reducing-balance
            interest schedules and real-world per-kilometre costs. Spendometer puts every formula,
            worked example, and assumption upfront in clear Indian Rupee (₹) lakh and crore
            notation.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <Calculator
              className="h-6 w-6 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white">100% Client-Side</h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every EMI, SIP, FD, RD, and EV comparison executes locally in your browser without
              requiring logins or uploading financial inputs.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <ShieldCheck
              className="h-6 w-6 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white">Minimal Footprint</h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              No user accounts, no admin panel, and strict input validation across our entire
              toolset for fast, safe everyday use.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <BookOpen
              className="h-6 w-6 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <h3 className="mt-3 font-bold text-slate-900 dark:text-white">Clear Methodology</h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              Every calculator documents its mathematical formula, a realistic Indian worked
              example, and practical FAQs.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            How Spendometer Is Supported
          </h2>
          <p>
            Spendometer is free to use. To cover hosting and ongoing content maintenance, pages may
            display Google AdSense placements and clearly labeled partner affiliate links when
            enabled. Partner relationships never influence our mathematical formulas or comparison
            results.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/60">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">About the Author</h2>
            {identity.usingDevPlaceholders ? (
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                Dev Placeholder
              </span>
            ) : null}
          </div>
          <div className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
            <p>
              <strong>Name:</strong> {identity.authorName}
            </p>
            <p>
              <strong>Background:</strong> {identity.authorBio}
            </p>
            <p>
              <strong>Contact:</strong>{" "}
              {isValidEmailFormat(identity.contactPublicEmail) ? (
                <a
                  href={`mailto:${identity.contactPublicEmail}`}
                  className="font-semibold text-emerald-700 underline dark:text-emerald-400"
                >
                  {identity.contactPublicEmail}
                </a>
              ) : (
                identity.contactPublicEmail
              )}
            </p>
          </div>
        </section>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/calculators"
            className="rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Explore All Calculators
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </article>
  );
}
