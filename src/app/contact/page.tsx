import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/shared/SocialIcons";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { institutionConfig } from "@/config/institution";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Contact Basaveshwara Primary (CBSE) School, Naregal — address, phone numbers, email, school timings, and Google Maps directions.",
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageBanner
        title="Contact Us"
        subtitle="Reach out to our school office for general enquiries, admissions, or campus visits."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-ivory-50 border border-slate-200 rounded-xl p-7">
            <MapPin className="w-6 h-6 text-saffron-600 mb-3" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold text-navy-900 mb-2">Campus Address</h2>
            <p className="text-slate-700 leading-relaxed mb-5">
              {institutionConfig.address.fullAddress}
            </p>
            <a
              href={institutionConfig.integrations.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold px-4 py-2.5 rounded transition-colors"
            >
              <span>Open in Google Maps</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-ivory-50 border border-slate-200 rounded-xl p-7">
            <Phone className="w-6 h-6 text-saffron-600 mb-3" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold text-navy-900 mb-3">Phone &amp; Email</h2>
            <ul className="space-y-2.5 text-sm text-slate-700">
              <li>
                <strong>Office:</strong>{" "}
                <a
                  href={`tel:${institutionConfig.contact.officePhone.replace(/\s+/g, "")}`}
                  className="text-navy-900 hover:text-saffron-600"
                >
                  {institutionConfig.contact.officePhone}
                </a>
              </li>
              <li>
                <strong>Additional:</strong>{" "}
                <a
                  href={`tel:${institutionConfig.contact.additionalPhone.replace(/\s+/g, "")}`}
                  className="text-navy-900 hover:text-saffron-600"
                >
                  {institutionConfig.contact.additionalPhone}
                </a>
              </li>
              <li>
                <strong>Landline:</strong> {institutionConfig.contact.landline}
              </li>
              <li>
                <strong>Admission Enquiry:</strong>{" "}
                <a
                  href={`tel:${institutionConfig.contact.admissionEnquiry.replace(/\s+/g, "")}`}
                  className="text-navy-900 font-semibold hover:text-saffron-600"
                >
                  {institutionConfig.contact.admissionEnquiry}
                </a>
              </li>
              <li className="pt-1 flex items-center gap-2">
                <Mail className="w-4 h-4 text-saffron-600 shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${institutionConfig.contact.email}`}
                  className="text-navy-900 font-semibold hover:text-saffron-600"
                >
                  {institutionConfig.contact.email}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={`https://wa.me/${institutionConfig.contact.whatsappPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 bg-saffron-600 hover:bg-saffron-500 text-white text-xs font-semibold px-3.5 py-2 rounded"
              >
                <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="bg-ivory-50 border border-slate-200 rounded-xl p-7">
            <Clock className="w-6 h-6 text-saffron-600 mb-3" aria-hidden="true" />
            <h2 className="font-serif text-xl font-bold text-navy-900 mb-3">
              Timings &amp; Social Media
            </h2>
            <ul className="space-y-2 text-sm text-slate-700 mb-6">
              <li>{institutionConfig.timings.schoolWeekdays}</li>
              <li>{institutionConfig.timings.schoolSaturday}</li>
              <li className="pt-2">
                <strong>Office Hours:</strong> {institutionConfig.timings.officeHours}
              </li>
              <li>
                <strong>Lunch Break:</strong> {institutionConfig.timings.lunchBreak}
              </li>
            </ul>

            <div className="flex items-center gap-3">
              {institutionConfig.socialMedia.facebook && (
                <a
                  href={institutionConfig.socialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="p-2.5 rounded-lg bg-navy-900 text-white hover:bg-gold-500 hover:text-navy-950 transition-colors"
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
                  className="p-2.5 rounded-lg bg-navy-900 text-white hover:bg-gold-500 hover:text-navy-950 transition-colors"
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
                  className="p-2.5 rounded-lg bg-navy-900 text-white hover:bg-gold-500 hover:text-navy-950 transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
