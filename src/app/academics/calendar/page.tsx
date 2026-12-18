import { Calendar, Download, ExternalLink } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { academicCalendarContent } from "@/content/academics";

export const metadata = buildPageMetadata({
  title: "Academic Calendar 2026–2027",
  description:
    "View or download the 2026–2027 Academic Calendar for Basaveshwara Primary (CBSE) School, Naregal.",
  path: "/academics/calendar/",
});

export default function CalendarPage() {
  return (
    <>
      <PageBanner
        title={academicCalendarContent.title}
        subtitle={academicCalendarContent.description}
        breadcrumbs={[
          { label: "Academics", href: "/academics/" },
          { label: "Academic Calendar" },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ivory-50 border border-slate-200 rounded-2xl p-8 sm:p-10 text-center">
            <div className="w-16 h-16 rounded-full bg-navy-900 text-gold-400 flex items-center justify-center mx-auto mb-5">
              <Calendar className="w-8 h-8" aria-hidden="true" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-3">
              Almanac &amp; Academic Calendar ({academicCalendarContent.academicYear})
            </h2>
            <p className="text-slate-600 max-w-xl mx-auto mb-8">
              The official academic calendar PDF is hosted externally. Use the buttons below to
              open or download the document.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href={academicCalendarContent.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span>Open Calendar PDF</span>
              </a>
              <a
                href={academicCalendarContent.pdfUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-saffron-600 hover:bg-saffron-500 text-white font-semibold px-6 py-3 rounded transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
