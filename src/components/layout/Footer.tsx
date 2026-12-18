import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/shared/SocialIcons";
import { institutionConfig } from "@/config/institution";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-slate-300 border-t-4 border-gold-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Branding */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src={institutionConfig.branding.logoPath}
              alt={institutionConfig.branding.logoAlt}
              width={48}
              height={48}
              className="w-12 h-12 shrink-0"
            />
            <div>
              <p className="font-serif text-lg font-bold text-white leading-snug">
                {institutionConfig.identity.name}
              </p>
              <p className="text-xs text-gold-400">
                CBSE Aff. No. {institutionConfig.affiliation.affiliationNumber}
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Managed by {institutionConfig.identity.management}. Providing quality CBSE education for{" "}
            {institutionConfig.identity.classesOffered} in Naregal, Gadag District, Karnataka since{" "}
            {institutionConfig.identity.establishedYear}.
          </p>
          <div className="flex items-center gap-3 mt-5">
            {institutionConfig.socialMedia.facebook && (
              <a
                href={institutionConfig.socialMedia.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2 rounded bg-navy-900 hover:bg-gold-500 hover:text-navy-950 transition-colors"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            )}
            {institutionConfig.socialMedia.instagram && (
              <a
                href={institutionConfig.socialMedia.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 rounded bg-navy-900 hover:bg-gold-500 hover:text-navy-950 transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            )}
            {institutionConfig.socialMedia.youtube && (
              <a
                href={institutionConfig.socialMedia.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2 rounded bg-navy-900 hover:bg-gold-500 hover:text-navy-950 transition-colors"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="font-serif text-base font-bold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/about/" className="hover:text-gold-400 transition-colors">
                About School
              </Link>
            </li>
            <li>
              <Link href="/about/history/" className="hover:text-gold-400 transition-colors">
                School History &amp; Math
              </Link>
            </li>
            <li>
              <Link href="/about/management/" className="hover:text-gold-400 transition-colors">
                Board of Directors
              </Link>
            </li>
            <li>
              <Link href="/admissions/" className="hover:text-gold-400 transition-colors">
                Admissions
              </Link>
            </li>
            <li>
              <Link href="/facilities/" className="hover:text-gold-400 transition-colors">
                Facilities
              </Link>
            </li>
            <li>
              <Link href="/rte/" className="hover:text-gold-400 transition-colors">
                Right to Education (RTE)
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Academics & Compliance */}
        <div>
          <h3 className="font-serif text-base font-bold text-white mb-4">Academics</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/academics/" className="hover:text-gold-400 transition-colors">
                Curriculum (Classes I–X)
              </Link>
            </li>
            <li>
              <Link href="/academics/methodology/" className="hover:text-gold-400 transition-colors">
                Teaching Methodology
              </Link>
            </li>
            <li>
              <Link href="/faculty/" className="hover:text-gold-400 transition-colors">
                Faculty &amp; Staff
              </Link>
            </li>
            <li>
              <Link href="/academics/calendar/" className="hover:text-gold-400 transition-colors">
                Academic Calendar 2026–2027
              </Link>
            </li>
            <li>
              <Link href="/mandatory-disclosure/" className="hover:text-gold-400 transition-colors">
                Mandatory Public Disclosure
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h3 className="font-serif text-base font-bold text-white mb-4">Contact Us</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold-500 shrink-0 mt-1" aria-hidden="true" />
              <span>{institutionConfig.address.fullAddress}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold-500 shrink-0" aria-hidden="true" />
              <span>
                Office: {institutionConfig.contact.officePhone}
                <br />
                Admission: {institutionConfig.contact.admissionEnquiry}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-gold-500 shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${institutionConfig.contact.email}`}
                className="hover:text-gold-400 transition-colors"
              >
                {institutionConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-navy-900 bg-navy-950/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {institutionConfig.identity.name}, Naregal. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link href="/privacy-policy/" className="hover:text-gold-400 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms/" className="hover:text-gold-400 transition-colors">
              Terms of Use
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
