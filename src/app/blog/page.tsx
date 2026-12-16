import { BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { BlogCard } from "@/components/blog/BlogCard";
import { AdSlot } from "@/components/monetization/AdSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllBlogPosts } from "@/lib/blog/mdx";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Personal Finance & Automobile Guides for India",
  description:
    "Practical, rupee-focused guides on Car Loan EMIs, Mutual Fund SIPs, Fixed Deposits, Recurring Deposits, and EV vs Petrol ownership costs in India.",
  path: "/blog",
  keywords: [
    "indian personal finance blog",
    "car loan guide india",
    "sip vs fd india",
    "ev vs petrol india guide",
  ],
});

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          Spendometer Guides
        </span>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Finance &amp; Automobile Guides for India
        </h1>
        <p className="mt-2.5 max-w-2xl text-base text-slate-600 dark:text-slate-300">
          In-depth rupee-by-rupee walkthroughs, worked calculations, and practical decision guides
          connected directly to our calculators.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>

      <AdSlot slotId="blog-index-bottom" format="horizontal" />
    </div>
  );
}
