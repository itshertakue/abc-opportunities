import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdUnit from "@/components/AdUnit";
import CategoryFilterClient from "@/components/CategoryFilterClient";
import { getPostsByCategory } from "@/lib/posts";
import { buildCollectionJsonLd } from "@/lib/seo";
import { CATEGORIES, SITE_CONFIG } from "@/lib/site";

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return { title: "Category" };
  return {
    title: `${cat.name} Opportunities`,
    description: cat.description,
    keywords: [cat.name, `${cat.name} jobs`, "opportunities", SITE_CONFIG.name],
    alternates: {
      canonical: `/category/${cat.slug}`,
    },
    openGraph: {
      title: `${cat.name} Opportunities – ${SITE_CONFIG.name}`,
      description: cat.description,
      url: `${SITE_CONFIG.url}/category/${cat.slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  const posts = getPostsByCategory(slug);
  const jsonLd = buildCollectionJsonLd(
    `${cat.name} Opportunities`,
    cat.description,
    `/category/${cat.slug}`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mb-8">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 dark:bg-teal-950/70 text-[#0F4C5C] dark:text-teal-300 mb-2">
          Category
        </span>
        <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white tracking-tight">
          {cat.name} Opportunities
        </h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1 max-w-2xl">
          {cat.description}
        </p>
      </div>

      <AdUnit ezoicId={105} />

      <Suspense
        fallback={
          <div className="text-sm text-slate-500">Loading opportunities...</div>
        }
      >
        <CategoryFilterClient posts={posts} activeCategory={slug} />
      </Suspense>
    </div>
  );
}
