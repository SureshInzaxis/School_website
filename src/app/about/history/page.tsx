import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { historyContent } from "@/content/history";

export const metadata = buildPageMetadata({
  title: "School History & Halakere Samsthan Math",
  description:
    "Explore the five-century heritage of Halakere Samsthan Math, His Holiness Dr. Abhinava Annadana Mahaswamiji, and the educational milestones of SAVVP Samiti.",
  path: "/about/history/",
});

export default function HistoryPage() {
  return (
    <>
      <PageBanner
        title="School History & Heritage"
        subtitle="Rooted in the five-century spiritual and educational legacy of Halakere Samsthan Math."
        breadcrumbs={[{ label: "About Us", href: "/about/" }, { label: "School History" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
              {historyContent.halakereMath.title}
            </h2>
            <div className="space-y-4 text-slate-700 leading-relaxed">
              {historyContent.halakereMath.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div className="bg-ivory-50 border border-gold-500/30 rounded-2xl p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-saffron-600 mb-2">
              {historyContent.presentPontiff.title}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-4">
              {historyContent.presentPontiff.name}
            </h2>
            <div className="space-y-4 text-slate-700 leading-relaxed">
              {historyContent.presentPontiff.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900 mb-6">
              Institutional Milestones
            </h2>
            <div className="border-l-2 border-gold-500 pl-6 space-y-8">
              {historyContent.timeline.map((item) => (
                <div key={item.year} className="relative">
                  <span className="absolute -left-[33px] top-1 w-4 h-4 rounded-full bg-saffron-600 border-2 border-white" />
                  <p className="text-sm font-bold text-saffron-600">{item.year}</p>
                  <h3 className="font-serif text-xl font-bold text-navy-900 mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 mt-1 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
