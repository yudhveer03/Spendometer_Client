/**
 * Centralized public environment accessor for Spendometer_Client.
 * Only `NEXT_PUBLIC_*` keys are exposed to client components.
 */

export const publicEnv = {
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),
  apiBaseUrl: (process.env.NEXT_PUBLIC_API_BASE_URL || "").trim().replace(/\/+$/, ""),
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || "",
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID?.trim() || "",
  turnstileSiteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "",
  affiliateAutoLoanUrl: process.env.NEXT_PUBLIC_AFFILIATE_AUTO_LOAN_URL?.trim() || "",
  affiliateLoanUrl: process.env.NEXT_PUBLIC_AFFILIATE_LOAN_URL?.trim() || "",
  affiliateSipUrl: process.env.NEXT_PUBLIC_AFFILIATE_SIP_URL?.trim() || "",
  affiliateFdUrl: process.env.NEXT_PUBLIC_AFFILIATE_FD_URL?.trim() || "",
  affiliateInsuranceUrl: process.env.NEXT_PUBLIC_AFFILIATE_INSURANCE_URL?.trim() || "",
  affiliateFuelCardUrl: process.env.NEXT_PUBLIC_AFFILIATE_FUEL_CARD_URL?.trim() || "",
} as const;

/**
 * Builds an absolute backend endpoint URL from `NEXT_PUBLIC_API_BASE_URL`.
 * Returns null if unconfigured or invalid.
 */
export function buildApiUrl(apiPath: string): string | null {
  const base = (process.env.NEXT_PUBLIC_API_BASE_URL || publicEnv.apiBaseUrl)
    .trim()
    .replace(/\/+$/, "");
  if (!base) return null;

  try {
    const parsed = new URL(base);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    const normalizedPath = apiPath.startsWith("/") ? apiPath : `/${apiPath}`;
    return `${parsed.origin}${normalizedPath}`;
  } catch {
    return null;
  }
}
