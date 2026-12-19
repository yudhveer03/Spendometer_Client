import { describe, expect, it } from "vitest";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/blog/mdx";
import { getCalculatorBySlug } from "@/lib/calculators/registry";

describe("MDX blog loader and content validation", () => {
  it("loads all 3 India-focused blog posts with valid frontmatter and 800+ words each", () => {
    const posts = getAllBlogPosts();
    expect(posts).toHaveLength(3);

    for (const post of posts) {
      expect(post.wordCount).toBeGreaterThanOrEqual(800);
      expect(post.readingTimeMinutes).toBeGreaterThanOrEqual(4);
      expect(post.author).toBe("Spendometer");
      expect(post.relatedCalculators.length).toBeGreaterThan(0);

      for (const calcSlug of post.relatedCalculators) {
        expect(getCalculatorBySlug(calcSlug)).toBeDefined();
      }
    }
  });

  it("blocks path-traversal and invalid slugs safely", () => {
    expect(getBlogPostBySlug("../../package")).toBeNull();
    expect(getBlogPostBySlug("non-existent-post")).toBeNull();
  });
});
