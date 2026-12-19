import { afterEach, describe, expect, it, vi } from "vitest";
import { buildApiUrl } from "@/lib/config/env";
import { getRequiredContactIdentity, getRequiredSiteUrl } from "@/lib/config/site-env";

describe("Required production environment and API base URL validation", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("returns development placeholders when variables are missing in non-production", () => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("CONTACT_PUBLIC_EMAIL", "");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

    const contact = getRequiredContactIdentity();
    const siteUrl = getRequiredSiteUrl();

    expect(contact.usingDevPlaceholder).toBe(true);
    expect(contact.contactPublicEmail).toBe("");
    expect(siteUrl).toBe("http://localhost:3000");
  });

  it("throws listing missing variables when NODE_ENV=production", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("CONTACT_PUBLIC_EMAIL", "");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

    expect(() => getRequiredContactIdentity()).toThrow(/CONTACT_PUBLIC_EMAIL/);
    expect(() => getRequiredSiteUrl()).toThrow(/NEXT_PUBLIC_SITE_URL/);
  });

  it("throws when CONTACT_PUBLIC_EMAIL has an invalid email format", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("CONTACT_PUBLIC_EMAIL", "not-an-email");

    expect(() => getRequiredContactIdentity()).toThrow(/valid email/i);
  });

  it("succeeds in production when all required variables are provided", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("CONTACT_PUBLIC_EMAIL", "contact@spendometer.in");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://spendometer.in/");

    const contact = getRequiredContactIdentity();
    const siteUrl = getRequiredSiteUrl();

    expect(contact.usingDevPlaceholder).toBe(false);
    expect(contact.contactPublicEmail).toBe("contact@spendometer.in");
    expect(siteUrl).toBe("https://spendometer.in");
  });

  it("builds valid backend API URLs from NEXT_PUBLIC_API_BASE_URL", () => {
    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "https://api.spendometer.in/");
    expect(buildApiUrl("/api/contact")).toBe("https://api.spendometer.in/api/contact");

    vi.stubEnv("NEXT_PUBLIC_API_BASE_URL", "");
    expect(buildApiUrl("/api/contact")).toBeNull();
  });
});
