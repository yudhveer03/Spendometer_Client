import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Terms of Use",
  description:
    "Terms and conditions governing your use of Spendometer finance and automobile calculators and guides.",
  path: "/terms",
});

export default function TermsPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Terms of Use", path: "/terms" },
  ];

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Terms of Use
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Last updated: December 12, 2026
        </p>
      </header>

      <div className="space-y-8 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using Spendometer, you agree to be bound by these Terms of Use and our{" "}
            <Link
              href="/disclaimer"
              className="font-semibold text-emerald-700 underline dark:text-emerald-400"
            >
              Financial Disclaimer
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-emerald-700 underline dark:text-emerald-400"
            >
              Privacy Policy
            </Link>
            . If you disagree with any part of these terms, please discontinue use of the site.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            2. Permitted Educational &amp; Personal Use
          </h2>
          <p>
            Spendometer calculators and articles are provided free of charge for personal,
            non-commercial financial and automobile estimation. You agree not to scrape, automate
            excessive API requests, attempt unauthorized access, or disrupt site availability.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            3. Accuracy &amp; No Warranty
          </h2>
          <p>
            All calculators and guides are provided &ldquo;as is&rdquo; without warranties of any
            kind. While we test formulas against standard Indian banking and compounding
            conventions, Spendometer does not guarantee that figures match a specific bank&apos;s
            sanction schedule, tax assessment, or dealership quotation.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            4. Limitation of Liability &amp; Third-Party Links
          </h2>
          <p>
            Spendometer shall not be liable for any financial loss, loan rejection, tax liability,
            or purchasing decision arising from reliance on estimates shown on this website. Links
            to external financial institutions or affiliate partners are provided for convenience
            only.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">5. Governing Law</h2>
          <p>
            These terms are governed by the applicable laws of India. We may update these terms
            periodically by posting the revised version on this page.
          </p>
        </section>
      </div>
    </article>
  );
}
