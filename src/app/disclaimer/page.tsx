import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: `Important disclaimer and applicant safety notice for ${SITE_CONFIG.name}.`,
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="bg-white dark:bg-[#0C1E26] rounded-2xl border border-[#E2E8F0] dark:border-slate-700 dark:border-slate-800 p-6 sm:p-10 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white">Disclaimer</h1>
        <p>
          {SITE_CONFIG.name} ({SITE_CONFIG.domain}) is an independent career and
          educational opportunity aggregator. Unless explicitly stated, we are
          not the direct employer, recruiter, or scholarship awarding body.
        </p>
        <p>
          <strong>Zero Application Fees:</strong> {SITE_CONFIG.name} never
          charges applicants any fee to view listings or apply. Always verify
          official application instructions and never pay money to third parties
          promising guaranteed job placements or scholarships.
        </p>
        <p>
          While we strive to publish accurate deadlines and requirements,
          organizations may update or close openings without prior notice.
          Always confirm final details on the official provider&apos;s website.
        </p>
      </div>
    </div>
  );
}
