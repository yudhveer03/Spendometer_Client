import Link from "next/link";
import { Mail, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { getRequiredContactIdentity } from "@/lib/config/site-env";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Contact Spendometer",
  description:
    "Get in touch with Spendometer for calculator feedback, formula corrections, or privacy requests.",
  path: "/contact",
});

export default function ContactPage() {
  const { contactPublicEmail } = getRequiredContactIdentity();
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <article className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Contact Spendometer
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Have a suggestion for an Indian finance or automobile calculator, spotted a formula issue,
          or want to raise a privacy request? Send a message below.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <div className="space-y-6 lg:col-span-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">Direct Email</h2>
            {contactPublicEmail ? (
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                You can also write to{" "}
                <a
                  href={`mailto:${contactPublicEmail}`}
                  className="font-semibold text-emerald-700 underline dark:text-emerald-400"
                >
                  {contactPublicEmail}
                </a>{" "}
                for editorial inquiries or data removal requests.
              </p>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Use the contact form on this page to send feedback, calculator suggestions, or
                data-removal requests.
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
              Privacy &amp; Data Handling
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Spendometer calculators run in your browser and never transmit financial figures.
              Contact messages are kept solely to respond to your inquiry, protected against spam,
              and automatically deleted after 1 year. Read the{" "}
              <Link
                href="/privacy-policy"
                className="font-semibold text-emerald-700 underline dark:text-emerald-400"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
