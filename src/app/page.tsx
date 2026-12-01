import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Briefcase, Globe, GraduationCap, Sparkles } from "lucide-react";
import AdUnit from "@/components/AdUnit";
import OpportunityCard from "@/components/OpportunityCard";
import { getPostsByCategory } from "@/lib/posts";
import { buildWebsiteJsonLd } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
  description: SITE_CONFIG.description,
};

const HOME_SECTIONS = [
  {
    slug: "remote",
    title: "Global",
    subtitle: "Remote jobs, paid international internships & global roles",
    icon: Globe,
  },
  {
    slug: "fellowships",
    title: "Fellowships",
    subtitle: "Fully funded fellowships, research grants & leadership programs",
    icon: GraduationCap,
  },
  {
    slug: "zimbabwe",
    title: "Zimbabwe",
    subtitle: "Latest corporate, NGO, graduate trainee & local vacancies",
    icon: Briefcase,
  },
  {
    slug: "careerhack",
    title: "CareerHack",
    subtitle: "Scholarships, competitions, CV tips & career growth guides",
    icon: Sparkles,
  },
];

export default function HomePage() {
  const jsonLd = buildWebsiteJsonLd();

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Banner */}
      <section className="bg-linear-to-br from-[#4C2A85] via-[#3d216e] to-[#301A55] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F05A47] text-white mb-4">
              Updated Daily
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight mb-4">
              Discover Global Jobs, Zimbabwe Vacancies &amp; Funded Fellowships
            </h1>
            <p className="text-base sm:text-lg text-purple-100/90 leading-relaxed mb-7">
              ABC Opportunities curates verified remote jobs, local Zimbabwe
              openings, scholarships, fellowships, and practical career advice
              in one fast, mobile-friendly hub.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/category/remote"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F05A47] hover:bg-[#d94937] text-white font-semibold text-sm transition-colors"
              >
                Explore Remote Jobs
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/category/zimbabwe"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
              >
                Zimbabwe Vacancies
              </Link>
              <Link
                href="/category/fellowships"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-colors"
              >
                Fellowships
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Opportunity Sections (6 cards per section, matching ApplyNOW layout) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
        <AdUnit ezoicId={101} />
        {HOME_SECTIONS.map((section, idx) => {
          const posts = getPostsByCategory(section.slug, 6);
          const Icon = section.icon;
          return (
            <div key={section.slug}>
              <section aria-labelledby={`heading-${section.slug}`}>
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-4 mb-6 border-b border-[#E4E7EC]">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-xl bg-[#F7F5FA] text-[#4C2A85] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2
                        id={`heading-${section.slug}`}
                        className="text-2xl font-extrabold text-[#301A55] tracking-tight"
                      >
                        {section.title}
                      </h2>
                      <p className="text-sm text-slate-600 mt-0.5">
                        {section.subtitle}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/category/${section.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4C2A85] hover:text-[#F05A47] shrink-0 transition-colors"
                  >
                    View all {section.title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {posts.map((post) => (
                    <OpportunityCard key={post.slug} post={post} />
                  ))}
                </div>
              </section>
              {idx === 1 ? <AdUnit ezoicId={102} className="mt-10" /> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
