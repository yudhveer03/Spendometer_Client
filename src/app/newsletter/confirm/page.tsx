import { Suspense } from "react";
import { NewsletterTokenAction } from "@/components/forms/NewsletterTokenAction";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Confirm Newsletter Subscription",
  description: "Confirm your Spendometer email newsletter subscription.",
  path: "/newsletter/confirm",
  noIndex: true,
});

export default function NewsletterConfirmPage() {
  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Confirm Your Subscription
      </h1>
      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            Loading verification details...
          </div>
        }
      >
        <NewsletterTokenAction
          endpoint="/api/newsletter/confirm"
          promptText="Click below to complete your double opt-in subscription to Spendometer updates."
          buttonLabel="Confirm Subscription"
          pendingLabel="Confirming..."
          missingTokenNotice="This page requires a valid confirmation link from your email. If you need assistance, reach out via our"
          defaultSuccessMessage="Your subscription is confirmed!"
          defaultErrorMessage="Unable to verify confirmation link."
          buttonTone="primary"
        />
      </Suspense>
    </section>
  );
}
