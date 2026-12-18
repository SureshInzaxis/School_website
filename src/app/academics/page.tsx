import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { academicProgrammes } from "@/content/academics";

export const metadata = buildPageMetadata({
  title: "Academic Curriculum (Classes I to X)",
  description:
    "CBSE curriculum for Primary School (Classes I–V), Middle School (Classes VI–VIII), and Secondary School (Classes IX–X) at Basaveshwara Primary (CBSE) School, Naregal.",
  path: "/academics/",
});

export default function AcademicsPage() {
  return (
    <>
      <PageBanner
        title="Academic Curriculum"
        subtitle="CBSE-aligned curriculum for Classes I to X, balancing scholastic rigour with co-scholastic growth."
        breadcrumbs={[{ label: "Academics" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {academicProgrammes.map((prog) => (
            <div
              key={prog.id}
              id={prog.id}
              className="scroll-mt-32 bg-ivory-50 border border-slate-200 rounded-2xl p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-gold-100 text-navy-900 px-3 py-1 rounded-full mb-2">
                    {prog.classes}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
                    {prog.title}
                  </h2>
                </div>
                <BookOpen className="w-8 h-8 text-saffron-600 hidden sm:block" aria-hidden="true" />
              </div>

              <p className="text-slate-700 leading-relaxed mb-6">{prog.description}</p>

              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-3">
                Subjects Taught
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {prog.subjects.map((subj) => (
                  <div
                    key={subj}
                    className="bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm font-medium text-navy-900 flex items-center gap-2.5"
                  >
                    <span className="w-2 h-2 rounded-full bg-gold-500 shrink-0" />
                    <span>{subj}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap gap-4 pt-4">
            <Link
              href="/academics/methodology/"
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded transition-colors"
            >
              <span>Teaching Methodology (English)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/academics/calendar/"
              className="inline-flex items-center gap-2 border border-navy-900 text-navy-900 hover:bg-ivory-50 font-semibold px-6 py-3 rounded transition-colors"
            >
              <span>Academic Calendar 2026–2027</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
