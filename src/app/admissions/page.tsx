import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { WhatsAppEnquiryForm } from "@/components/admissions/WhatsAppEnquiryForm";
import { buildPageMetadata } from "@/config/seo";
import { institutionConfig } from "@/config/institution";
import { admissionsContent } from "@/content/admissions";

export const metadata = buildPageMetadata({
  title: "Admissions",
  description:
    "Admission enquiry details for Classes I to X at Basaveshwara Primary (CBSE) School, Naregal.",
  path: "/admissions/",
});

export default function AdmissionsPage() {
  return (
    <>
      <PageBanner
        title="Admissions"
        subtitle="Enquire about admissions for Classes I to X (CBSE Curriculum)."
        breadcrumbs={[{ label: "Admissions" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
              Admission Enquiry Information
            </h2>
            <p className="text-slate-700 leading-relaxed text-base sm:text-lg">
              {admissionsContent.introduction}
            </p>

            <div className="bg-ivory-50 border border-slate-200 rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">
                    Admission Enquiry Number
                  </p>
                  <a
                    href={`tel:${institutionConfig.contact.admissionEnquiry.replace(/\s+/g, "")}`}
                    className="text-lg font-bold text-navy-900 hover:text-saffron-600"
                  >
                    {institutionConfig.contact.admissionEnquiry}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Official Email</p>
                  <a
                    href={`mailto:${institutionConfig.contact.email}`}
                    className="font-semibold text-navy-900 hover:text-saffron-600"
                  >
                    {institutionConfig.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Office Timings</p>
                  <p className="text-sm text-slate-700">
                    {institutionConfig.timings.officeHours} (Lunch Break:{" "}
                    {institutionConfig.timings.lunchBreak})
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${institutionConfig.contact.admissionEnquiry.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-5 py-3 rounded transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call Admission Desk</span>
              </a>
              <a
                href={`https://wa.me/${institutionConfig.contact.whatsappPrimary}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-navy-900 text-navy-900 hover:bg-ivory-50 font-semibold px-5 py-3 rounded transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <p className="text-sm text-slate-500 italic">{admissionsContent.unconfirmedNote}</p>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-ivory-50 border border-gold-500/40 rounded-2xl p-7 shadow-sm">
              <h3 className="font-serif text-xl font-bold text-navy-900 mb-2">
                Quick WhatsApp Enquiry
              </h3>
              <p className="text-sm text-slate-600 mb-5">
                Fill in the details below to start a WhatsApp conversation with our office.
              </p>
              <WhatsAppEnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
