import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const SAFE_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const FrontmatterSchema = z.object({
  title: z.string().min(10).max(140),
  description: z.string().min(30).max(320),
  publishedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
  updatedAt: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  category: z.enum(["Loans & EMI", "Savings & Investments", "Automobile & Fuel"]),
  tags: z.array(z.string().min(2)).min(1).max(8),
  author: z.string().min(2).default("Spendometer Editorial Team"),
  relatedCalculators: z.array(z.string().min(2)).min(1),
  featured: z.boolean().optional().default(false),
});

export type BlogFrontmatter = z.infer<typeof FrontmatterSchema>;

export interface BlogPostSummary extends BlogFrontmatter {
  slug: string;
  wordCount: number;
  readingTimeMinutes: number;
}

export interface BlogPostDetail extends BlogPostSummary {
  content: string;
}

function countWords(mdxContent: string): number {
  const plainText = mdxContent
    // Remove fenced code blocks
    .replace(/```[\s\S]*?```/g, " ")
    // Remove JSX/HTML tags
    .replace(/<[^>]+>/g, " ")
    // Keep Markdown link text, strip URL
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    // Strip formatting characters
    .replace(/[#>*_`~|:-]/g, " ")
    .trim();

  if (!plainText) return 0;
  return plainText.split(/\s+/).filter(Boolean).length;
}

function readAndParsePost(fileName: string): BlogPostDetail {
  const slug = fileName.replace(/\.mdx$/, "");
  if (!SAFE_SLUG_REGEX.test(slug)) {
    throw new Error(`Invalid blog filename slug: ${fileName}`);
  }

  const fullPath = path.join(BLOG_DIR, fileName);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  const frontmatter = FrontmatterSchema.parse(data);

  const wordCount = countWords(content);
  const readingTimeMinutes = Math.max(1, Math.ceil(wordCount / 200));

  return {
    slug,
    ...frontmatter,
    wordCount,
    readingTimeMinutes,
    content,
  };
}

export function getAllBlogSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""))
    .filter((slug) => SAFE_SLUG_REGEX.test(slug));
}

export function getAllBlogPosts(): BlogPostSummary[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  const files = fs.readdirSync(BLOG_DIR).filter((file) => file.endsWith(".mdx"));

  const posts: BlogPostSummary[] = files.map((file) => {
    const detail = readAndParsePost(file);
    return {
      slug: detail.slug,
      title: detail.title,
      description: detail.description,
      publishedAt: detail.publishedAt,
      updatedAt: detail.updatedAt,
      category: detail.category,
      tags: detail.tags,
      author: detail.author,
      relatedCalculators: detail.relatedCalculators,
      featured: detail.featured,
      wordCount: detail.wordCount,
      readingTimeMinutes: detail.readingTimeMinutes,
    };
  });

  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getBlogPostBySlug(slug: string): BlogPostDetail | null {
  if (!SAFE_SLUG_REGEX.test(slug)) {
    return null;
  }

  const expectedFile = `${slug}.mdx`;
  if (!fs.existsSync(BLOG_DIR)) return null;
  const files = fs.readdirSync(BLOG_DIR);
  if (!files.includes(expectedFile)) {
    return null;
  }

  return readAndParsePost(expectedFile);
}

export function getBlogPostsBySlugs(slugs: string[]): BlogPostSummary[] {
  if (slugs.length === 0) return [];
  const slugSet = new Set(slugs);
  return getAllBlogPosts().filter((post) => slugSet.has(post.slug));
}

export function formatPublishDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
