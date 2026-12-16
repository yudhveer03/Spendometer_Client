import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How Spendometer handles calculator privacy, contact and newsletter submissions, cookies, and Google AdSense/Analytics.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Privacy Policy", path: "/privacy-policy" },
  ];

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Last updated: December 12, 2026
        </p>
      </header>

      <div className="space-y-8 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            1. Calculators Run 100% Client-Side (No Financial Data Collected)
          </h2>
          <p>
            All Spendometer calculators—including Loan EMIs, SIP, FD, RD, Simple/Compound Interest,
            EV vs Petrol, Running Cost, and Fuel Cost—execute entirely inside your web browser. Any
            income, loan principal, fuel price, or investment figures you enter are{" "}
            <strong>never transmitted to, logged by, or stored on Spendometer servers</strong>.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            2. Contact Form &amp; Newsletter Data Handling
          </h2>
          <p>
            We do not offer user accounts or logins. Personal information is collected only if you
            voluntarily submit a message through our Contact page or opt in to our optional email
            newsletter:
          </p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              <strong>Contact Submissions:</strong> Submitting the contact form stores your name,
              email address, subject, message text, submission timestamp, and an{" "}
              <strong>HMAC-hashed IP address</strong> (when IP hashing is enabled on our API
              backend) in our MongoDB Atlas database solely for reviewing your inquiry and
              preventing spam or abuse.
            </li>
            <li>
              <strong>Retention &amp; Deletion:</strong> Contact submission records (including any
              hashed IP metadata) automatically expire and are deleted after{" "}
              <strong>365 days</strong> via a database TTL index. You may also request earlier
              deletion at any time via our{" "}
              <Link
                href="/contact"
                className="font-semibold text-emerald-700 underline dark:text-emerald-400"
              >
                Contact page
              </Link>{" "}
              or direct contact email.
            </li>
            <li>
              <strong>Newsletter Signups (Double Opt-In):</strong> Submitting your email creates a
              pending confirmation record and sends a signed 48-hour confirmation link. Your address
              is marked as subscribed only after you confirm on the confirmation page. Each update
              email includes a signed unsubscribe link, and unsubscribing takes effect immediately.
            </li>
            <li>
              <strong>Anti-Spam &amp; Security Metadata:</strong> API endpoints process transient IP
              and email rate-limiting counters (via Upstash Redis in production) and Cloudflare
              Turnstile verification tokens to prevent automated abuse. We never sell, rent, or
              trade contact or subscriber email lists to third parties.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            3. Browser Storage, Cookies, Google AdSense &amp; Analytics
          </h2>
          <p>
            Spendometer saves your light/dark theme choice locally in your browser&apos;s{" "}
            <code>localStorage</code> under the key <code>spendometer-theme</code>. This preference
            stays on your device.
          </p>
          <p>When Google AdSense and/or Google Analytics are enabled on Spendometer:</p>
          <ul className="list-disc space-y-2 pl-6">
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on your prior
              visits to Spendometer or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to
              users based on their visits across the internet.
            </li>
            <li>
              You may opt out of personalized advertising by visiting{" "}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-700 underline dark:text-emerald-400"
              >
                Google Ads Settings
              </a>{" "}
              or{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-700 underline dark:text-emerald-400"
              >
                aboutads.info
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            4. Third-Party &amp; Affiliate Links
          </h2>
          <p>
            Spendometer articles and partner boxes may link to banks, insurers, or mutual fund
            platforms. Once you click an outbound link, the destination site&apos;s own privacy
            policy and cookie practices govern your visit.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            5. Data Deletion &amp; Contact Us
          </h2>
          <p>
            You may request deletion of any contact inquiry or newsletter record you previously
            submitted at any time by reaching out via our{" "}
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
