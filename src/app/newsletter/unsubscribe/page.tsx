import { Suspense } from "react";
import { NewsletterTokenAction } from "@/components/forms/NewsletterTokenAction";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Newsletter Unsubscribe",
  description: "Manage your Spendometer email newsletter subscription.",
  path: "/newsletter/unsubscribe",
  noIndex: true,
});

export default function NewsletterUnsubscribePage() {
  return (
    <section className="mx-auto w-full max-w-2xl px-4 py-12 sm:px-6">
      <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        Unsubscribe from Spendometer
      </h1>
      <Suspense
        fallback={
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
            Loading subscription details...
          </div>
        }
      >
        <NewsletterTokenAction
          endpoint="/api/newsletter/unsubscribe"
          promptText="Click below to confirm unsubscribing your email address from Spendometer updates."
          buttonLabel="Confirm Unsubscribe"
          pendingLabel="Updating..."
          missingTokenNotice="This page requires a valid unsubscribe link from a Spendometer newsletter email. If you need help removing your address, please reach us via the"
          defaultSuccessMessage="You have been unsubscribed."
          defaultErrorMessage="Unable to verify unsubscribe token."
          buttonTone="neutral"
        />
      </Suspense>
    </section>
  );
}
