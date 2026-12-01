import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Globe,
  GraduationCap,
  Search,
  Sparkles,
} from "lucide-react";
import AdUnit from "@/components/AdUnit";
import OpportunityCard from "@/components/OpportunityCard";
import {
  formatPostDate,
  getAllPosts,
  getPostsByCategory,
} from "@/lib/posts";
import { buildWebsiteJsonLd } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  description: SITE_CONFIG.description,
};

export default function HomePage() {
  const jsonLd = buildWebsiteJsonLd();
  const latestAll = getAllPosts().slice(0, 3);
  const remotePosts = getPostsByCategory("remote", 5);
  const fellowshipPosts = getPostsByCategory("fellowships", 3);
  const zimbabwePosts = getPostsByCategory("zimbabwe", 6);
  const careerHackPosts = getPostsByCategory("careerhack", 3);

  const featuredRemote = remotePosts[0];
  const sideRemote = remotePosts.slice(1, 5);

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Split Hero + Just Posted Spotlight */}
      <section className="bg-linear-to-br from-[#082F3A] via-[#0F4C5C] to-[#135D6E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Search + Quick Categories */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30">
                <Sparkles className="w-3.5 h-3.5" />
                Curated Daily • Zero Fees
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Your Next{" "}
                <span className="text-amber-300">Global Career</span> or Funded
                Fellowship Starts Here
              </h1>

              <p className="text-base sm:text-lg text-teal-100/90 leading-relaxed max-w-2xl">
                Browse verified remote jobs, Zimbabwe corporate &amp; NGO
                vacancies, international fellowships, and scholarships in one
                clean career hub.
              </p>

              {/* Inline Search Form */}
              <form
                action="/blog"
                method="GET"
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl"
              >
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    name="q"
                    placeholder="Search roles, fellowships, NGOs, or Harare..."
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 rounded-xl bg-[#D97706] hover:bg-[#b45309] text-white font-bold text-sm transition-colors shrink-0"
                >
                  Search Openings
                </button>
              </form>

              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  href="/category/remote"
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold border border-white/15 transition-colors"
                >
                  Remote Jobs
                </Link>
                <Link
                  href="/category/zimbabwe"
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold border border-white/15 transition-colors"
                >
                  Zimbabwe Vacancies
                </Link>
                <Link
                  href="/category/fellowships"
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold border border-white/15 transition-colors"
                >
                  Fellowships
                </Link>
                <Link
                  href="/category/careerhack"
                  className="px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs sm:text-sm font-semibold border border-white/15 transition-colors"
                >
                  Scholarships &amp; Guides
                </Link>
              </div>
            </div>

            {/* Right Column: Just Posted Spotlight */}
            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    Just Posted
                  </span>
                  <Link
                    href="/blog"
                    className="text-xs font-semibold text-teal-100 hover:text-white inline-flex items-center gap-1"
                  >
                    See all <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="space-y-3">
                  {latestAll.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="block p-3.5 rounded-xl bg-white/8 hover:bg-white/15 border border-white/10 transition-colors group"
                    >
                      <div className="flex items-center justify-between gap-2 text-[11px] text-teal-200 mb-1">
                        <span className="font-bold text-amber-300">
                          {item.categoryName}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatPostDate(item.date)}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-white group-hover:text-amber-200 line-clamp-2 leading-snug">
                        {item.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-14 sm:space-y-16">
        <AdUnit ezoicId={101} />

        {/* Section 1: Global & Remote (Editorial Split Layout) */}
        <section aria-labelledby="heading-remote">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[#E2E8F0] dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/70 text-[#0F4C5C] dark:text-teal-300">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="heading-remote"
                  className="text-xl sm:text-2xl font-extrabold text-[#082F3A] dark:text-white tracking-tight"
                >
                  Global &amp; Remote Openings
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Work-from-anywhere roles, NGO consultancies &amp; paid remote
                  internships
                </p>
              </div>
            </div>
            <Link
              href="/category/remote"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C5C] dark:text-teal-300 hover:text-[#D97706] dark:hover:text-amber-400 shrink-0"
            >
              All Remote Jobs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {featuredRemote && (
              <div className="lg:col-span-5 flex">
                <OpportunityCard post={featuredRemote} variant="card" />
              </div>
            )}
            <div className="lg:col-span-7 flex flex-col gap-3.5 justify-between">
              {sideRemote.map((post) => (
                <OpportunityCard key={post.slug} post={post} variant="row" />
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Fellowships & Grants */}
        <section aria-labelledby="heading-fellowships">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[#E2E8F0] dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-[#D97706] dark:text-amber-400">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="heading-fellowships"
                  className="text-xl sm:text-2xl font-extrabold text-[#082F3A] dark:text-white tracking-tight"
                >
                  Funded Fellowships
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Research fellowships, international mobility &amp; leadership
                  grants
                </p>
              </div>
            </div>
            <Link
              href="/category/fellowships"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C5C] dark:text-teal-300 hover:text-[#D97706] dark:hover:text-amber-400 shrink-0"
            >
              All Fellowships <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fellowshipPosts.map((post) => (
              <OpportunityCard key={post.slug} post={post} variant="card" />
            ))}
          </div>
        </section>

        <AdUnit ezoicId={102} />

        {/* Section 3: Zimbabwe Job Board (2-column compact job rows) */}
        <section aria-labelledby="heading-zimbabwe">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[#E2E8F0] dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-teal-950/70 text-[#0F4C5C] dark:text-teal-300">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="heading-zimbabwe"
                  className="text-xl sm:text-2xl font-extrabold text-[#082F3A] dark:text-white tracking-tight"
                >
                  Zimbabwe Job Board
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Latest corporate, mining, NGO &amp; graduate trainee vacancies
                </p>
              </div>
            </div>
            <Link
              href="/category/zimbabwe"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C5C] dark:text-teal-300 hover:text-[#D97706] dark:hover:text-amber-400 shrink-0"
            >
              All Zimbabwe Jobs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {zimbabwePosts.map((post) => (
              <OpportunityCard key={post.slug} post={post} variant="row" />
            ))}
          </div>
        </section>

        {/* Section 4: CareerHack & Scholarships Spotlight Band */}
        <section
          aria-labelledby="heading-careerhack"
          className="rounded-3xl bg-[#F0FDFA] dark:bg-[#0B222A] border border-teal-200/70 dark:border-teal-900/60 p-5 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-teal-200/70 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-white dark:bg-slate-800 text-[#D97706] dark:text-amber-400 shadow-xs">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2
                  id="heading-careerhack"
                  className="text-xl sm:text-2xl font-extrabold text-[#082F3A] dark:text-white tracking-tight"
                >
                  Scholarships &amp; CareerHack
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  University scholarships, competitions &amp; career growth
                  resources
                </p>
              </div>
            </div>
            <Link
              href="/category/careerhack"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0F4C5C] dark:text-teal-300 hover:text-[#D97706] dark:hover:text-amber-400 shrink-0"
            >
              Explore CareerHack <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {careerHackPosts.map((post) => (
              <OpportunityCard key={post.slug} post={post} variant="card" />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
