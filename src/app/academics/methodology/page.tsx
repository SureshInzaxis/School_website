import { CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { teachingMethodologyContent } from "@/content/academics";

export const metadata = buildPageMetadata({
  title: "Teaching Methodology — English",
  description:
    "Learner-centred, activity-based, and communicative English teaching methodologies at Basaveshwara Primary (CBSE) School, Naregal.",
  path: "/academics/methodology/",
});

export default function MethodologyPage() {
  return (
    <>
      <PageBanner
        title={teachingMethodologyContent.title}
        subtitle={teachingMethodologyContent.introduction}
        breadcrumbs={[
          { label: "Academics", href: "/academics/" },
          { label: "Teaching Methodology" },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachingMethodologyContent.methods.map((method) => (
              <div
                key={method.name}
                className="bg-ivory-50 border border-slate-200 rounded-xl p-6 hover:border-gold-500 transition-colors"
              >
                <div className="flex items-start gap-3 mb-2">
                  <CheckCircle2 className="w-5 h-5 text-saffron-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <h2 className="font-serif text-lg font-bold text-navy-900">{method.name}</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pl-8">{method.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
