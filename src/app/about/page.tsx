import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${SITE_CONFIG.name}, our mission, and how we curate global remote jobs, Zimbabwe vacancies, fellowships, and scholarships.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="bg-white dark:bg-[#0C1E26] rounded-2xl border border-[#E2E8F0] dark:border-slate-700 dark:border-slate-800 p-6 sm:p-10 space-y-6">
        <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white">
          About {SITE_CONFIG.name}
        </h1>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          {SITE_CONFIG.name} ({SITE_CONFIG.domain}) is an independent career and
          education discovery platform designed to connect students, job
          seekers, and professionals with verified global and local
          opportunities.
        </p>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">What We Curate</h2>
        <ul className="list-disc pl-6 space-y-2 text-slate-700 dark:text-slate-300">
          <li>
            <strong>Global &amp; Remote Jobs:</strong> International remote
            positions, consultancies, and paid remote internships.
          </li>
          <li>
            <strong>Zimbabwe Vacancies:</strong> Verified corporate, NGO,
            graduate trainee, and academic openings across Zimbabwe.
          </li>
          <li>
            <strong>Fellowships &amp; Scholarships:</strong> Fully funded and
            partial academic fellowships, research grants, and scholarships.
          </li>
          <li>
            <strong>CareerHack:</strong> Practical guides covering CVs, cover
            letters, interviews, and professional growth.
          </li>
        </ul>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">Our Commitment</h2>
        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
          {SITE_CONFIG.name} acts strictly as an information platform. We never
          charge applicants any fees to browse listings or apply for
          opportunities. Every listing directs candidates to the official
          application portal of the hiring organization or scholarship provider.
        </p>

        <div className="pt-4 border-t border-[#E2E8F0] dark:border-slate-700 flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/contact" className="text-[#0F4C5C] hover:text-[#D97706]">
            Contact Us &rarr;
          </Link>
          <Link
            href="/editorial-policy"
            className="text-[#0F4C5C] hover:text-[#D97706]"
          >
            Read Our Editorial Policy &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
