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
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-[#E4E7EC] space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs, fellowships, scholarships, or locations..."
            className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-[#E4E7EC] focus:outline-none focus:border-[#4C2A85] bg-[#FBFAFC]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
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
                ? "bg-[#4C2A85] text-white"
                : "bg-[#F7F5FA] text-[#4C2A85] hover:bg-[#ede8f5]"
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
                  ? "bg-[#4C2A85] text-white"
                  : "bg-[#F7F5FA] text-[#4C2A85] hover:bg-[#ede8f5]"
              }`}
            >
              {cat.name}
            </Link>
          ))}
          {tagParam && (
            <Link
              href={activeCategory ? `/category/${activeCategory}` : "/blog"}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#F05A47]/10 text-[#F05A47]"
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
        <div className="bg-white rounded-2xl border border-[#E4E7EC] p-10 text-center">
          <p className="text-base font-semibold text-[#301A55] mb-1">
            No matching opportunities found
          </p>
          <p className="text-sm text-slate-600 mb-4">
            Try clearing your search filter or browsing all categories.
          </p>
          <Link
            href="/blog"
            className="inline-block px-4 py-2 rounded-lg bg-[#4C2A85] text-white text-sm font-semibold"
          >
            View All Opportunities
          </Link>
        </div>
      )}
    </div>
  );
}
