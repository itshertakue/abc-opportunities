import { Suspense } from "react";
import type { Metadata } from "next";
import AdUnit from "@/components/AdUnit";
import CategoryFilterClient from "@/components/CategoryFilterClient";
import { getAllPosts } from "@/lib/posts";
import { buildCollectionJsonLd } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Opportunities",
  description:
    "Browse the latest remote jobs, Zimbabwe vacancies, fellowships, internships, and scholarships.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: `All Opportunities – ${SITE_CONFIG.name}`,
    description:
      "Browse the latest remote jobs, Zimbabwe vacancies, fellowships, internships, and scholarships.",
    url: `${SITE_CONFIG.url}/blog`,
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const jsonLd = buildCollectionJsonLd(
    "All Opportunities",
    "Browse the latest remote jobs, Zimbabwe vacancies, fellowships, internships, and scholarships.",
    "/blog"
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white tracking-tight">
          All Opportunities
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Search and filter {posts.length} newly posted jobs, fellowships, and
          scholarships.
        </p>
      </div>

      <AdUnit ezoicId={105} />

      <Suspense
        fallback={
          <div className="text-sm text-slate-500">Loading opportunities...</div>
        }
      >
        <CategoryFilterClient posts={posts} />
      </Suspense>
    </div>
  );
}
