const BLOCKED_HOSTS = new Set([
  "rbi.org.in",
  "amfiindia.com",
  "irdai.gov.in",
  "incometaxindia.gov.in",
  "dicgc.org.in",
  "sebi.gov.in",
  "iocl.com",
  "pib.gov.in",
  "localhost",
  "127.0.0.1",
  "example.com",
]);

/**
 * Validates that a configured affiliate URL is an external HTTP(S) partner link
 * and never a regulatory, government, or placeholder domain.
 */
export function getValidAffiliateUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }

    const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
    if (!host || BLOCKED_HOSTS.has(host) || host.endsWith(".gov.in") || host.endsWith(".nic.in")) {
      return null;
    }

    return parsed.toString();
  } catch {
    return null;
  }
}
