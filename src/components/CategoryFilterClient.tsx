"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Search, X } from "lucide-react";
import OpportunityCard from "@/components/OpportunityCard";
import { OpportunityPost } from "@/lib/posts";
import { CATEGORIES } from "@/lib/site";

export default function CategoryFilterClient({
  posts,
  activeCategory,
}: {
  posts: OpportunityPost[];
  activeCategory?: string;
}) {
  const searchParams = useSearchParams();
  const tagParam = searchParams.get("tag")?.toLowerCase() || "";
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);

  const filtered = useMemo(() => {
    return posts.filter((post) => {
      if (
        tagParam &&
        !post.tags.some((t) => t.toLowerCase() === tagParam) &&
        !post.title.toLowerCase().includes(tagParam)
      ) {
        return false;
      }
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          post.title.toLowerCase().includes(q) ||
          post.excerpt.toLowerCase().includes(q) ||
          post.categoryName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [posts, tagParam, query]);

  return (
    <div className="space-y-6">
      {/* Search + Category Filter Bar */}
      <div className="bg-white dark:bg-[#0C1E26] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-slate-800 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs, fellowships, scholarships, or locations..."
            className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-[#E2E8F0] dark:border-slate-700 focus:outline-none focus:border-[#0F4C5C] dark:focus:border-teal-400 bg-[#F8FAFC] dark:bg-slate-900 dark:text-slate-100"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/blog"
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
              !activeCategory
                ? "bg-[#0F4C5C] text-white"
                : "bg-teal-50 dark:bg-slate-800 text-[#0F4C5C] dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-slate-700"
            }`}
          >
            All
          </Link>
          {CATEGORIES.slice(0, 4).map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                activeCategory === cat.slug
                  ? "bg-[#0F4C5C] text-white"
                  : "bg-teal-50 dark:bg-slate-800 text-[#0F4C5C] dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-slate-700"
              }`}
            >
              {cat.name}
            </Link>
          ))}
          {tagParam && (
            <Link
              href={activeCategory ? `/category/${activeCategory}` : "/blog"}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-amber-100 dark:bg-amber-950/60 text-[#b45309] dark:text-amber-300"
            >
              Tag: {tagParam}
              <X className="w-3 h-3" />
            </Link>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((post) => (
            <OpportunityCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="bg-white dark:bg-[#0C1E26] rounded-2xl border border-[#E2E8F0] dark:border-slate-800 p-10 text-center">
          <p className="text-base font-semibold text-[#082F3A] dark:text-white mb-1">
            No matching opportunities found
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Try clearing your search filter or browsing all categories.
          </p>
          <Link
            href="/blog"
            className="inline-block px-4 py-2 rounded-lg bg-[#0F4C5C] text-white text-sm font-semibold"
          >
            View All Opportunities
          </Link>
        </div>
      )}
    </div>
  );
}
