import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `Terms of Use governing access to ${SITE_CONFIG.name} (${SITE_CONFIG.domain}).`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="bg-white dark:bg-[#0C1E26] rounded-2xl border border-[#E2E8F0] dark:border-slate-700 dark:border-slate-800 p-6 sm:p-10 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white">Terms of Use</h1>
        <p className="text-sm text-slate-500">
          Last updated: December 1, 2026
        </p>

        <p>
          By accessing or using {SITE_CONFIG.name} ({SITE_CONFIG.url}), you
          agree to be bound by these Terms of Use and our Privacy Policy.
        </p>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">
          1. Informational Purpose
        </h2>
        <p>
          {SITE_CONFIG.name} provides job, fellowship, scholarship, and career
          information for personal, non-commercial use. We do not guarantee the
          availability, accuracy, or outcome of any listed opportunity.
        </p>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">
          2. Intellectual Property
        </h2>
        <p>
          All original branding, layout, and editorial summaries on{" "}
          {SITE_CONFIG.domain} belong to {SITE_CONFIG.name}. Organization names,
          logos, and trademarks remain the property of their respective owners.
        </p>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">
          3. Limitation of Liability
        </h2>
        <p>
          The website is provided on an &ldquo;as-is&rdquo; and
          &ldquo;as-available&rdquo; basis without warranties of any kind.{" "}
          {SITE_CONFIG.name} is not liable for any direct or indirect damages
          arising from your use of the site or third-party application links.
        </p>
      </div>
    </div>
  );
}
