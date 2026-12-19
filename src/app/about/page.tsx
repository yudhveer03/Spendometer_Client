import Link from "next/link";
import { Calculator, ShieldCheck, BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getRequiredContactIdentity, isValidEmailFormat } from "@/lib/config/site-env";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "About Spendometer",
  description:
    "Learn how Spendometer builds fast, transparent, client-side finance and automobile calculators tailored for Indian Rupee decisions.",
  path: "/about",
});

export default function AboutPage() {
  const { contactPublicEmail } = getRequiredContactIdentity();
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
            Why Spendometer Exists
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
              No user accounts, no logins, and no unnecessary tracking—just fast, focused
              calculators ready whenever you need them.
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
            Methodology &amp; Corrections
          </h2>
          <p>
            Every calculator on Spendometer uses standard financial and automotive arithmetic:
            reducing-balance monthly EMI schedules for car, bike, and general loans;
            beginning-of-month compounding for mutual fund SIPs with optional annual step-up;
            quarterly compounding by default for Indian bank Fixed Deposits and monthly-installment
            Recurring Deposits; standard simple and periodic compound interest; and transparent
            per-kilometre running, fuel, and break-even ownership calculations for vehicles. Guides
            and worked examples cite official sources or clearly labeled illustrative assumptions
            rather than live bank quotes. Corrections or bug reports can be sent to{" "}
            {isValidEmailFormat(contactPublicEmail) ? (
              <a
                href={`mailto:${contactPublicEmail}`}
                className="font-semibold text-emerald-700 underline dark:text-emerald-400"
              >
                {contactPublicEmail}
              </a>
            ) : (
              <Link
                href="/contact"
                className="font-semibold text-emerald-700 underline dark:text-emerald-400"
              >
                the contact page
              </Link>
            )}
            .
          </p>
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
            Contact Spendometer
          </Link>
        </div>
      </div>
    </article>
  );
}
