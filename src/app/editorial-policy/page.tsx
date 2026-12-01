import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description: `How ${SITE_CONFIG.name} verifies, formats, and updates job, fellowship, and scholarship listings.`,
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="bg-white dark:bg-[#0C1E26] rounded-2xl border border-[#E2E8F0] dark:border-slate-700 dark:border-slate-800 p-6 sm:p-10 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white">
          Editorial Policy
        </h1>
        <p>
          Our editorial team at {SITE_CONFIG.name} reviews opportunities before
          publishing to ensure every listing includes clear role summaries,
          eligibility criteria, deadlines, and official application links.
        </p>
        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">
          Verification Standards
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Listings are sourced from official company career pages,
            universities, NGOs, and recognized fellowship bodies.
          </li>
          <li>
            We exclude postings that request upfront application payments from
            job seekers.
          </li>
          <li>
            Corrections or takedown requests can be sent to{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-[#0F4C5C] font-semibold underline"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            and are reviewed promptly.
          </li>
        </ul>
      </div>
    </div>
  );
}
