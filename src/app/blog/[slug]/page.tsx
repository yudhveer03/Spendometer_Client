import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowRight, Calculator, Calendar, Clock, User } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BlogCard } from "@/components/blog/BlogCard";
import { mdxComponents } from "@/components/blog/MdxComponents";
import { AdSlot } from "@/components/monetization/AdSlot";
import { AffiliateBox } from "@/components/monetization/AffiliateBox";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  formatPublishDate,
  getAllBlogPosts,
  getAllBlogSlugs,
  getBlogPostBySlug,
} from "@/lib/blog/mdx";
import { getCalculatorBySlug, type CalculatorDefinition } from "@/lib/calculators/registry";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

interface BlogPostRouteProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt || post.publishedAt,
  });
}

export default async function BlogPostPage({ params }: BlogPostRouteProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  const relatedCalculators = post.relatedCalculators
    .map((calcSlug) => getCalculatorBySlug(calcSlug))
    .filter((item): item is CalculatorDefinition => Boolean(item));

  const primaryAffiliate = relatedCalculators[0]?.affiliate;
  const otherPosts = getAllBlogPosts().filter((item) => item.slug !== post.slug);

  return (
    <article className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd
        data={buildArticleJsonLd({
          title: post.title,
          description: post.description,
          path: `/blog/${post.slug}`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt || post.publishedAt,
          authorName: post.author,
        })}
      />

      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-8 border-b border-slate-200 pb-6 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="rounded-full bg-emerald-100 px-3 py-1 font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {post.readingTimeMinutes} min read
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          {post.title}
        </h1>

        <p className="mt-3 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          {post.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5" aria-hidden="true" />
            {post.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Published <time dateTime={post.publishedAt}>{formatPublishDate(post.publishedAt)}</time>
          </span>
          {post.updatedAt ? (
            <span>
              Updated <time dateTime={post.updatedAt}>{formatPublishDate(post.updatedAt)}</time>
            </span>
          ) : null}
        </div>
      </header>

      <div className="max-w-none">
        <MDXRemote
          source={post.content}
          components={mdxComponents}
          options={{
            mdxOptions: {
              remarkPlugins: [remarkGfm],
            },
            blockJS: true,
            blockDangerousJS: true,
          }}
        />
      </div>

      <p
        role="note"
        className="mt-8 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-900/70 dark:text-slate-400"
      >
        <strong>Editorial Note:</strong> Examples and tax/rate notes are for educational comparison
        only. Always verify lender terms, RTO fees, and tax rules independently.{" "}
        <Link
          href="/disclaimer"
          className="font-semibold text-emerald-700 underline dark:text-emerald-400"
        >
          Read full disclaimer
        </Link>
        .
      </p>

      <AdSlot slotId={`blog-${post.slug}-bottom`} format="horizontal" />

      {primaryAffiliate ? (
        <AffiliateBox
          title={primaryAffiliate.title}
          description={primaryAffiliate.description}
          ctaLabel={primaryAffiliate.ctaLabel}
          href={primaryAffiliate.href}
          partnerName={primaryAffiliate.partnerName}
          badge={primaryAffiliate.badge}
        />
      ) : null}

      {relatedCalculators.length > 0 ? (
        <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Calculators Mentioned in This Guide
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {relatedCalculators.map((calc) => (
              <Link
                key={calc.slug}
                href={`/calculators/${calc.slug}`}
                className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-emerald-500 hover:bg-white dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-emerald-500"
              >
                <div>
                  <div className="flex items-center gap-2 font-bold text-slate-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-emerald-400">
                    <Calculator
                      className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{calc.shortTitle}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {calc.summary}
                  </p>
                </div>
                <ArrowRight
                  className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-emerald-600"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {otherPosts.length > 0 ? (
        <section className="mt-10">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              More Guides from Spendometer
            </h2>
            <Link
              href="/blog"
              className="text-sm font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
            >
              All guides
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {otherPosts.map((other) => (
              <BlogCard key={other.slug} post={other} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
