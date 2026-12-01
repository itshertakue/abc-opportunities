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
      <div className="bg-white rounded-2xl border border-[#E4E7EC] p-6 sm:p-10 space-y-8">
        <div>
          <h1 className="text-3xl font-extrabold text-[#301A55] mb-3">
            Contact {SITE_CONFIG.name}
          </h1>
          <p className="text-slate-700 leading-relaxed">
            Have feedback, a listing correction, or an opportunity you would
            like featured on {SITE_CONFIG.name}? Reach out to our team using the
            details below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl bg-[#F7F5FA] border border-[#E4E7EC] space-y-2">
            <Mail className="w-6 h-6 text-[#4C2A85]" />
            <h2 className="text-lg font-bold text-[#301A55]">
              General Inquiries &amp; Feedback
            </h2>
            <p className="text-sm text-slate-600">
              For platform questions, broken links, or partnership inquiries:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-block text-sm font-bold text-[#F05A47] hover:underline"
            >
              {SITE_CONFIG.email}
            </a>
          </div>

          <div
            id="post-a-job"
            className="p-5 rounded-xl bg-[#F7F5FA] border border-[#E4E7EC] space-y-2"
          >
            <MessageSquare className="w-6 h-6 text-[#4C2A85]" />
            <h2 className="text-lg font-bold text-[#301A55]">Post a Job</h2>
            <p className="text-sm text-slate-600">
              Organizations and recruiters can submit verified vacancies,
              internships, or fellowship calls via email with the official
              application link and deadline.
            </p>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Submit%20Opportunity%20Listing`}
              className="inline-block text-sm font-bold text-[#4C2A85] hover:text-[#F05A47]"
            >
              Submit a Listing &rarr;
            </a>
          </div>
        </div>

        <div className="p-5 rounded-xl border border-[#E4E7EC] bg-[#FBFAFC] flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#4C2A85] shrink-0 mt-0.5" />
          <p className="text-sm text-slate-600 leading-relaxed">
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
