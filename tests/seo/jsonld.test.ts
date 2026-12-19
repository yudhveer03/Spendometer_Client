import { describe, expect, it } from "vitest";
import { publicEnv } from "@/lib/config/env";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  safeJsonLdStringify,
} from "@/lib/seo/jsonld";

describe("JSON-LD safety and builders", () => {
  it("escapes <, >, &, and Unicode line separators to prevent script injection", () => {
    const payload = {
      name: '</script><script>alert("xss")</script> & more\u2028\u2029',
    };
    const serialized = safeJsonLdStringify(payload);

    expect(serialized).not.toContain("<");
    expect(serialized).not.toContain(">");
    expect(serialized).not.toContain("&");
    expect(serialized).not.toContain("\u2028");
    expect(serialized).not.toContain("\u2029");
    expect(serialized).toContain("\\u003c/script\\u003e");
    expect(serialized).toContain("\\u0026");
  });

  it("builds valid BreadcrumbList schema", () => {
    const schema = buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Calculators", path: "/calculators" },
    ]);
    expect(schema["@type"]).toBe("BreadcrumbList");
    expect(schema.itemListElement).toHaveLength(2);
    expect(schema.itemListElement[0].position).toBe(1);
  });

  it("builds valid FAQPage schema", () => {
    const schema = buildFaqJsonLd([{ question: "How is EMI calculated?", answer: "Using P*r..." }]);
    expect(schema["@type"]).toBe("FAQPage");
    expect(schema.mainEntity[0]["@type"]).toBe("Question");
  });

  it("builds valid Article schema with Spendometer Organization author and publisher", () => {
    const schema = buildArticleJsonLd({
      title: "SIP vs FD",
      description: "Comparison for Indian investors",
      path: "/blog/sip-vs-fd",
      datePublished: "2026-01-15",
    });
    expect(schema["@type"]).toBe("Article");
    expect(schema.headline).toBe("SIP vs FD");
    expect(schema.author).toEqual({
      "@type": "Organization",
      name: "Spendometer",
      url: publicEnv.siteUrl,
    });
    expect(schema.publisher).toEqual({
      "@type": "Organization",
      name: "Spendometer",
      url: publicEnv.siteUrl,
    });
  });
});
