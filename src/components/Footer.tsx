import Link from "next/link";
import { Compass } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#082F3A] text-white mt-16 border-t border-[#0F4C5C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#D97706] text-white">
                <Compass className="w-4 h-4" />
              </span>
              <span className="text-lg font-bold tracking-tight">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed">
              Connecting ambitious talent with verified global remote jobs,
              Zimbabwe openings, funded fellowships, scholarships, and career
              insights.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
              Opportunities
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/category/remote" className="hover:text-white">
                  Global &amp; Remote Jobs
                </Link>
              </li>
              <li>
                <Link href="/category/fellowships" className="hover:text-white">
                  Fellowships &amp; Grants
                </Link>
              </li>
              <li>
                <Link href="/category/zimbabwe" className="hover:text-white">
                  Zimbabwe Vacancies
                </Link>
              </li>
              <li>
                <Link href="/category/careerhack" className="hover:text-white">
                  CareerHack &amp; Scholarships
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white">
                  Browse All Listings
                </Link>
              </li>
            </ul>
          </div>

          {/* Information (AdSense/Ezoic trust pages) */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
              Company
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact &amp; Post a Job
                </Link>
              </li>
              <li>
                <Link href="/editorial-policy" className="hover:text-white">
                  Editorial Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-white">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
              Legal &amp; Privacy
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <Link href="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms of Use
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name} (
            {SITE_CONFIG.domain}). All rights reserved.
          </p>
          <p>
            {SITE_CONFIG.name} never charges applicants fees to apply for
            listed opportunities.
          </p>
        </div>
      </div>
    </footer>
  );
}
