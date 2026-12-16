import { describe, expect, it } from "vitest";
import { getValidAffiliateUrl } from "@/lib/monetization/affiliate";

describe("Affiliate URL safety & gating", () => {
  it("returns null for empty, invalid, or non-affiliate regulatory domains", () => {
    expect(getValidAffiliateUrl("")).toBeNull();
    expect(getValidAffiliateUrl(undefined)).toBeNull();
    expect(getValidAffiliateUrl("https://www.rbi.org.in")).toBeNull();
    expect(getValidAffiliateUrl("https://www.amfiindia.com")).toBeNull();
    expect(getValidAffiliateUrl("https://irdai.gov.in")).toBeNull();
    expect(getValidAffiliateUrl("https://www.incometaxindia.gov.in")).toBeNull();
    expect(getValidAffiliateUrl("javascript:alert(1)")).toBeNull();
  });

  it("allows valid external https partner URLs", () => {
    expect(getValidAffiliateUrl("https://partner.example-finance.in/offer")).toBe(
      "https://partner.example-finance.in/offer"
    );
  });
});
