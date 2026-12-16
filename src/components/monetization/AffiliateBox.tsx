import { ExternalLink, Info } from "lucide-react";
import { getValidAffiliateUrl } from "@/lib/monetization/affiliate";

interface AffiliateBoxProps {
  title: string;
  description: string;
  ctaLabel: string;
  href?: string;
  partnerName: string;
  badge?: string;
}

/**
 * Affiliate recommendation box with a mandatory visible disclosure line
 * and `rel="sponsored noopener noreferrer"` link hygiene.
 * Renders nothing unless a valid real affiliate URL is configured.
 */
export function AffiliateBox({
  title,
  description,
  ctaLabel,
  href,
  partnerName,
  badge = "Partner Offer",
}: AffiliateBoxProps) {
  const validHref = getValidAffiliateUrl(href);
  if (!validHref) {
    return null;
  }

  return (
    <aside
      aria-label={`Partner recommendation from ${partnerName}`}
      className="my-6 rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/80 via-white to-teal-50/60 p-5 shadow-xs dark:border-emerald-900/60 dark:from-emerald-950/30 dark:via-slate-900 dark:to-slate-900"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-emerald-800 uppercase dark:bg-emerald-900/60 dark:text-emerald-300">
              {badge}
            </span>
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {partnerName}
            </span>
          </div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white">{title}</h3>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {description}
          </p>
        </div>

        <div className="shrink-0">
          <a
            href={validHref}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
          >
            {ctaLabel}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      <p className="mt-3 flex items-start gap-1.5 border-t border-emerald-200/70 pt-2.5 text-xs text-slate-500 dark:border-emerald-900/50 dark:text-slate-400">
        <Info
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400"
          aria-hidden="true"
        />
        <span>
          <strong>Affiliate Disclosure:</strong> Spendometer may earn a referral commission at no
          additional cost to you if you choose to explore or apply via this partner link. Always
          compare terms independently.
        </span>
      </p>
    </aside>
  );
}
