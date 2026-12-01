import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { OpportunityPost, formatPostDate } from "@/lib/posts";

export default function OpportunityCard({ post }: { post: OpportunityPost }) {
  return (
    <article className="group bg-white rounded-xl border border-[#E4E7EC] hover:border-[#4C2A85]/40 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden">
      {post.featuredImage ? (
        <Link
          href={`/blog/${post.slug}`}
          className="block aspect-16/9 w-full overflow-hidden bg-[#F7F5FA]"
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
          className="block aspect-16/9 w-full bg-linear-to-br from-[#4C2A85] to-[#301A55] p-5 flex items-end"
        >
          <span className="text-xs font-bold uppercase tracking-wider text-[#F05A47] bg-white/95 px-2.5 py-1 rounded-md">
            {post.categoryName}
          </span>
        </Link>
      )}

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-2.5">
          <Link
            href={`/category/${post.categorySlug}`}
            className="font-semibold text-[#4C2A85] bg-[#F7F5FA] px-2.5 py-0.5 rounded-full hover:bg-[#ede8f5]"
          >
            {post.categoryName}
          </Link>
          <span className="inline-flex items-center gap-1 shrink-0">
            <Calendar className="w-3.5 h-3.5" />
            {formatPostDate(post.date)}
          </span>
        </div>

        <h3 className="text-base sm:text-[17px] font-bold text-[#252A34] group-hover:text-[#4C2A85] leading-snug mb-2 line-clamp-3">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        {post.excerpt && (
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4 flex-1">
            {post.excerpt}
          </p>
        )}

        <div className="pt-3 border-t border-[#F7F5FA] mt-auto">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F05A47] hover:text-[#4C2A85] transition-colors"
          >
            View Opportunity
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
