"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Compass, Menu, Search, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/site";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[#E2E8F0]">
      {/* Top Announcement Strip */}
      <div className="bg-[#082F3A] text-teal-100 text-[11px] sm:text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          <span className="truncate">
            Verified Remote Jobs, Zimbabwe Vacancies, Fellowships &amp;
            Scholarships
          </span>
          <span className="hidden sm:inline font-semibold text-amber-300 shrink-0">
            100% Free to Apply • Updated Regularly
          </span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            onClick={() => setMobileOpen(false)}
          >
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-linear-to-br from-[#0F4C5C] to-[#0D9488] text-white shadow-xs group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5" />
            </span>
            <div className="flex flex-col leading-none">
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-[#082F3A]">
                {SITE_CONFIG.name}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#D97706]">
                Global Career Hub
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) =>
              item.children ? (
                <div key={item.label} className="relative group">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#0F4C5C] rounded-lg hover:bg-teal-50/70 transition-colors"
                  >
                    {item.label}
                    <ChevronDown className="w-3.5 h-3.5 opacity-70" />
                  </Link>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full pt-1.5 w-52 z-50">
                    <div className="bg-white rounded-xl shadow-lg border border-[#E2E8F0] py-1.5">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.label}
                          href={sub.href}
                          className="block px-4 py-2 text-sm text-slate-700 hover:bg-teal-50 hover:text-[#0F4C5C] font-medium"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={
                    item.label === "Post a Job"
                      ? "ml-2 px-4 py-2 text-sm font-bold text-white bg-[#D97706] hover:bg-[#b45309] rounded-xl shadow-xs transition-colors"
                      : "px-3 py-2 text-sm font-semibold text-slate-700 hover:text-[#0F4C5C] rounded-lg hover:bg-teal-50/70 transition-colors"
                  }
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Search & Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <Link
              href="/blog"
              aria-label="Search opportunities"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#0F4C5C] bg-teal-50 hover:bg-teal-100/80 rounded-xl transition-colors"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">Explore All</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E2E8F0] bg-white max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="border-b border-slate-100 last:border-0 pb-1"
              >
                {item.children ? (
                  <>
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 py-2.5 text-sm font-semibold text-slate-800"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDropdown((prev) =>
                            prev === item.label ? null : item.label
                          )
                        }
                        aria-label={`Expand ${item.label}`}
                        className="p-2 text-[#0F4C5C]"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            openDropdown === item.label ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {openDropdown === item.label && (
                      <div className="pl-3 pb-2 grid grid-cols-2 gap-1.5">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-1.5 px-2.5 text-xs font-medium text-slate-700 hover:text-[#0F4C5C] rounded-lg bg-slate-50"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-2.5 text-sm font-semibold text-slate-800 hover:text-[#0F4C5C]"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
