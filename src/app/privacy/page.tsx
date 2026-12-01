import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name} (${SITE_CONFIG.domain}), including cookie usage and Google AdSense advertising disclosures.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="bg-white dark:bg-[#0C1E26] rounded-2xl border border-[#E2E8F0] dark:border-slate-700 dark:border-slate-800 p-6 sm:p-10 space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed">
        <h1 className="text-3xl font-extrabold text-[#082F3A] dark:text-white">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500">
          Last updated: December 1, 2026
        </p>

        <p>
          At {SITE_CONFIG.name} ({SITE_CONFIG.domain}), we respect your privacy
          and are committed to protecting personal information you share while
          using our website.
        </p>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">
          1. Information We Collect
        </h2>
        <p>
          We may collect information you voluntarily provide when contacting us
          via email, as well as standard technical log data such as browser
          type, device type, referring pages, approximate geographic region, and
          timestamps to maintain site security and performance.
        </p>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">
          2. Cookies and Google AdSense
        </h2>
        <p>
          {SITE_CONFIG.name} uses third-party advertising services, including{" "}
          <strong>Google AdSense</strong>, to display advertisements. Google
          and its partners use cookies (including the DoubleClick cookie) to
          serve ads based on your prior visits to this website or other websites
          on the internet.
        </p>
        <p>
          You may opt out of personalized advertising by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0F4C5C] font-semibold underline"
          >
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a
            href="https://www.aboutads.info"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#0F4C5C] font-semibold underline"
          >
            aboutads.info
          </a>
          .
        </p>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">
          3. Third-Party Links
        </h2>
        <p>
          Our listings contain links to external employer, university, and
          scholarship application portals. Once you leave {SITE_CONFIG.domain},
          we are not responsible for the privacy practices or content of those
          external websites.
        </p>

        <h2 className="text-xl font-bold text-[#082F3A] dark:text-white">4. Contact</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          at{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
            className="text-[#0F4C5C] font-semibold underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
