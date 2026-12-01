import type { Metadata } from "next";
import { Mail, MessageSquare, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Post a Job",
  description: `Contact ${SITE_CONFIG.name} for feedback, corrections, partnerships, or to submit a job or scholarship listing.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="bg-white dark:bg-[#0C1E26] rounded-2xl border border-[#E2E8F0] dark:border-slate-700 dark:border-slate-800 p-6 sm:p-10 space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white mb-3">
            Contact {SITE_CONFIG.name}
          </h1>
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            Have feedback, a listing correction, or an opportunity you would
            like featured on {SITE_CONFIG.name}? Reach out to our team using the
            details below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl bg-[#F0FDFA] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 space-y-2">
            <Mail className="w-6 h-6 text-[#0F4C5C]" />
            <h2 className="text-lg font-bold text-[#082F3A] dark:text-white">
              General Inquiries &amp; Feedback
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              For platform questions, broken links, or partnership inquiries:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-block text-sm font-bold text-[#D97706] hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          <div
            id="post-a-job"
            className="p-5 rounded-xl bg-[#F0FDFA] dark:bg-slate-800 border border-[#E2E8F0] dark:border-slate-700 space-y-2"
          >
            <MessageSquare className="w-6 h-6 text-[#0F4C5C]" />
            <h2 className="text-lg font-bold text-[#082F3A] dark:text-white">Post a Job</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Organizations and recruiters can submit verified vacancies,
              internships, or fellowship calls via email with the official
              application link and deadline.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Submit%20Opportunity%20Listing`}
              className="inline-block text-sm font-bold text-[#0F4C5C] hover:text-[#D97706]"
            >
              Submit a Listing &rarr;
            </a>
          </div>
        </div>

        <div className="p-5 rounded-xl border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900 dark:text-slate-100 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0F4C5C] shrink-0 mt-0.5" />
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            <strong>Important:</strong> {SITE_CONFIG.name} does not manage
            recruitment or application selections. For questions about your
            application status or eligibility, please contact the hiring
            organization directly through the official application link on the
            listing page.
          </p>
        </div>
      </div>
    </div>
  );
}
