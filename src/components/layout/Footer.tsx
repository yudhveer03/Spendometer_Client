import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const POPULAR_CALCULATORS = [
  { href: "/calculators/car-loan-emi", label: "Car Loan EMI" },
  { href: "/calculators/sip", label: "SIP Calculator" },
  { href: "/calculators/ev-vs-petrol", label: "EV vs Petrol" },
  { href: "/calculators", label: "All Calculators" },
];

const SITE_LINKS = [
  { href: "/blog", label: "Finance & Auto Blog" },
  { href: "/about", label: "About Spendometer" },
  { href: "/contact", label: "Contact Us" },
];

const LEGAL_LINKS = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/disclaimer", label: "Financial Disclaimer" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-bold text-slate-900 dark:text-white"
            >
              <Image
                src="/logo.png"
                alt=""
                width={32}
                height={32}
                unoptimized
                className="h-8 w-8 rounded-lg"
                aria-hidden="true"
              />
              <span>Spendometer</span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Fast, transparent personal finance and automobile calculators tailored for Indian
              rupee (₹) decisions — loans, investments, and vehicle ownership costs.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-100">
              Calculators
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {POPULAR_CALCULATORS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 transition hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-100">
              Resources
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {SITE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 transition hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-100">
              Legal &amp; Trust
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              {LEGAL_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-600 transition hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10">
          <NewsletterForm />
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-400">
          <p>
            &copy; {currentYear} Spendometer. All calculations are for informational purposes only.
          </p>
          <p>Built for Indian users (INR ₹ · Lakh / Crore grouping).</p>
        </div>
      </div>
    </footer>
  );
}
