import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { OpportunityPost, formatPostDate } from "@/lib/posts";

export default function OpportunityCard({
  post,
  variant = "card",
}: {
  post: OpportunityPost;
  variant?: "card" | "row";
}) {
  if (variant === "row") {
    return (
      <article className="group bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#0D9488]/60 p-4 sm:p-5 shadow-xs hover:shadow-md transition-all duration-200 flex items-start gap-4">
        {post.featuredImage ? (
          <Link
            href={`/blog/${post.slug}`}
            className="hidden sm:block w-24 h-24 rounded-xl overflow-hidden bg-slate-100 shrink-0"
          >
            <img
              src={post.featuredImage}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
        ) : (
          <div className="hidden sm:flex w-24 h-24 rounded-xl bg-linear-to-br from-[#0F4C5C] to-[#0D9488] text-white items-center justify-center font-extrabold text-xl shrink-0">
            {post.categoryName.slice(0, 2).toUpperCase()}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1.5">
            <Link
              href={`/category/${post.categorySlug}`}
              className="font-bold text-[#0F4C5C] bg-teal-50 px-2.5 py-0.5 rounded-full hover:bg-teal-100"
            >
              {post.categoryName}
            </Link>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {formatPostDate(post.date)}
            </span>
          </div>

          <h3 className="text-base font-bold text-[#0F172A] group-hover:text-[#0F4C5C] leading-snug mb-1.5 line-clamp-2">
            <Link href={`/blog/${post.slug}`}>{post.title}</Link>
          </h3>

          {post.excerpt && (
            <p className="text-xs sm:text-sm text-slate-600 line-clamp-2">
              {post.excerpt}
            </p>
          )}
        </div>

        <Link
          href={`/blog/${post.slug}`}
          aria-label={`Read ${post.title}`}
          className="p-2 rounded-xl bg-slate-50 group-hover:bg-[#0F4C5C] text-slate-500 group-hover:text-white transition-colors shrink-0 self-center"
        >
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#0D9488]/60 shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col overflow-hidden">
      <div className="relative">
        {post.featuredImage ? (
          <Link
            href={`/blog/${post.slug}`}
            className="block aspect-16/9 w-full overflow-hidden bg-slate-100"
          >
            <img
              src={post.featuredImage}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
            />
          </Link>
        ) : (
          <Link
            href={`/blog/${post.slug}`}
            className="block aspect-16/9 w-full bg-linear-to-br from-[#0F4C5C] to-[#082F3A] p-5 flex items-end"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-[#082F3A] bg-amber-400 px-2.5 py-1 rounded-md">
              {post.categoryName}
            </span>
          </Link>
        )}

        <Link
          href={`/category/${post.categorySlug}`}
          className="absolute top-3 left-3 text-[11px] font-bold uppercase tracking-wide text-white bg-[#082F3A]/85 backdrop-blur px-2.5 py-1 rounded-lg hover:bg-[#0F4C5C]"
        >
          {post.categoryName}
        </Link>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-2">
          <Calendar className="w-3.5 h-3.5 text-[#0D9488]" />
          <span>{formatPostDate(post.date)}</span>
        </div>

        <h3 className="text-base sm:text-[17px] font-bold text-[#0F172A] group-hover:text-[#0F4C5C] leading-snug mb-2 line-clamp-3">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        {post.excerpt && (
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4 flex-1">
            {post.excerpt}
          </p>
        )}

        <div className="pt-3 border-t border-slate-100 mt-auto flex items-center justify-between">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-sm font-bold text-[#0F4C5C] group-hover:text-[#D97706] transition-colors"
          >
            Read &amp; Apply
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          {post.tags[0] && (
            <span className="text-[11px] font-medium text-slate-400 truncate max-w-[110px]">
              #{post.tags[0]}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
