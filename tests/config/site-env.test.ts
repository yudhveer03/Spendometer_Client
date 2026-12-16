import { afterEach, describe, expect, it, vi } from "vitest";
import { buildApiUrl } from "@/lib/config/env";
import {
  getRequiredAboutIdentity,
  getRequiredContactIdentity,
  getRequiredSiteUrl,
} from "@/lib/config/site-env";

describe("Required production environment and API base URL validation", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns development placeholders when variables are missing in non-production", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("AUTHOR_NAME", "");
    vi.stubEnv("AUTHOR_BIO", "");
    vi.stubEnv("CONTACT_PUBLIC_EMAIL", "");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

    const about = getRequiredAboutIdentity();
    const contact = getRequiredContactIdentity();
    const siteUrl = getRequiredSiteUrl();

    expect(about.usingDevPlaceholders).toBe(true);
    expect(about.authorName).toContain("Placeholder");
    expect(contact.usingDevPlaceholder).toBe(true);
    expect(siteUrl).toBe("http://localhost:3000");
  });

  it("throws listing missing variables when NODE_ENV=production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("AUTHOR_NAME", "");
    vi.stubEnv("AUTHOR_BIO", "");
    vi.stubEnv("CONTACT_PUBLIC_EMAIL", "");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

    expect(() => getRequiredAboutIdentity()).toThrow(
      /AUTHOR_NAME, AUTHOR_BIO, CONTACT_PUBLIC_EMAIL/
    );
    expect(() => getRequiredContactIdentity()).toThrow(/CONTACT_PUBLIC_EMAIL/);
    expect(() => getRequiredSiteUrl()).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });

  it("succeeds in production when all required variables are provided", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("AUTHOR_NAME", "Aarav Mehta");
    vi.stubEnv("AUTHOR_BIO", "Independent personal finance researcher in India.");
    vi.stubEnv("CONTACT_PUBLIC_EMAIL", "editorial@spendometer.in");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://spendometer.in/");

    const about = getRequiredAboutIdentity();
    const contact = getRequiredContactIdentity();
    const siteUrl = getRequiredSiteUrl();

    expect(about.usingDevPlaceholders).toBe(false);
    expect(about.authorName).toBe("Aarav Mehta");
    expect(contact.contactPublicEmail).toBe("editorial@spendometer.in");
    expect(siteUrl).toBe("https://spendometer.in");
  });

  it("builds valid backend API URLs from NEXT_PUBLIC_API_BASE_URL", () => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.spendometer.in/");
    expect(buildApiUrl("/api/contact")).toBe("https://api.spendometer.in/api/contact");

    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "");
    expect(buildApiUrl("/api/contact")).toBeNull();
  });
});
