"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Phone,
  Mail,
  Clock,
  Award,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/shared/SocialIcons";
import { institutionConfig } from "@/config/institution";
import { mainNavigation } from "@/config/navigation";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const visibleNav = mainNavigation.filter(
    (item) => !item.featureKey || institutionConfig.features[item.featureKey]
  );

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Level 1: Top Information Bar */}
      <div className="bg-navy-950 text-slate-200 text-xs border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${institutionConfig.contact.officePhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold-500" aria-hidden="true" />
              <span>{institutionConfig.contact.officePhone}</span>
            </a>
            <a
              href={`mailto:${institutionConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 hover:text-gold-400 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold-500" aria-hidden="true" />
              <span>{institutionConfig.contact.email}</span>
            </a>
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-gold-500" aria-hidden="true" />
              <span>{institutionConfig.timings.schoolWeekdays}</span>
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-gold-400 font-medium">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              <span>CBSE Aff. No. {institutionConfig.affiliation.affiliationNumber}</span>
            </span>
            <div className="flex items-center gap-2.5" aria-label="Social media">
              {institutionConfig.socialMedia.facebook && (
                <a
                  href={institutionConfig.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-gold-400 transition-colors"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {institutionConfig.socialMedia.instagram && (
                <a
                  href={institutionConfig.socialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-gold-400 transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                </a>
              )}
              {institutionConfig.socialMedia.youtube && (
                <a
                  href={institutionConfig.socialMedia.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="hover:text-gold-400 transition-colors"
                >
                  <YoutubeIcon className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Level 2: Institution Branding Bar */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3.5 group">
            <img
              src={institutionConfig.branding.logoPath}
              alt={institutionConfig.branding.logoAlt}
              width={56}
              height={56}
              className="w-12 h-12 sm:w-14 sm:h-14 shrink-0 transition-transform group-hover:scale-105"
            />
            <div>
              <p className="font-serif text-lg sm:text-xl lg:text-2xl font-bold text-navy-900 leading-tight">
                {institutionConfig.identity.name}
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                {institutionConfig.identity.location} &bull; {institutionConfig.affiliation.board}
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/admissions/"
              className="hidden sm:inline-flex items-center gap-2 bg-saffron-600 hover:bg-saffron-500 text-white text-sm font-semibold px-5 py-2.5 rounded transition-colors shadow-sm"
            >
              <span>Admission Enquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 rounded border border-slate-200 text-navy-900 hover:bg-ivory-50"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Level 3: Main Navigation (Desktop) */}
      <nav
        aria-label="Main navigation"
        className="hidden lg:block bg-navy-900 text-white border-b-2 border-gold-500"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex items-center gap-1">
            {visibleNav.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const active = isActive(item.href);

              return (
                <li
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => hasChildren && setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={openDropdown === item.label}
                        onClick={() =>
                          setOpenDropdown(openDropdown === item.label ? null : item.label)
                        }
                        className={`inline-flex items-center gap-1 px-3.5 py-3 text-sm font-medium transition-colors ${
                          active
                            ? "text-gold-400 bg-navy-800"
                            : "text-slate-100 hover:text-gold-400 hover:bg-navy-800"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      {openDropdown === item.label && (
                        <ul className="absolute left-0 top-full w-60 bg-white text-slate-800 shadow-xl border-t-2 border-gold-500 py-1.5 z-50">
                          {item.children?.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block px-4 py-2 text-sm hover:bg-ivory-50 hover:text-navy-900 transition-colors"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`inline-block px-3.5 py-3 text-sm font-medium transition-colors ${
                        active
                          ? "text-gold-400 bg-navy-800"
                          : "text-slate-100 hover:text-gold-400 hover:bg-navy-800"
                      }`}
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-navy-900 text-white border-t border-navy-800 max-h-[80vh] overflow-y-auto"
        >
          <ul className="px-4 py-3 space-y-1">
            {visibleNav.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const expanded = mobileExpanded === item.label;

              return (
                <li key={item.label} className="border-b border-navy-800/70 last:border-none">
                  {hasChildren ? (
                    <div>
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setMobileExpanded(expanded ? null : item.label)}
                        className="w-full flex items-center justify-between py-2.5 text-sm font-medium text-slate-100"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`}
                        />
                      </button>
                      {expanded && (
                        <ul className="pl-4 pb-2 space-y-1">
                          {item.children?.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                className="block py-1.5 text-sm text-slate-300 hover:text-gold-400"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="block py-2.5 text-sm font-medium text-slate-100 hover:text-gold-400"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/admissions/"
                className="block w-full text-center bg-saffron-600 hover:bg-saffron-500 text-white text-sm font-semibold px-4 py-2.5 rounded"
              >
                Admission Enquiry
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
