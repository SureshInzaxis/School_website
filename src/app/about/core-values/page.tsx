import {
  Award,
  CheckCircle2,
  Equal,
  Flag,
  Heart,
  HeartHandshake,
  Leaf,
  Lightbulb,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { aboutContent, coreValues } from "@/content/about";

export const metadata = buildPageMetadata({
  title: "Our Core Values",
  description:
    "The 12 core values that guide student character development at Basaveshwara Primary (CBSE) School, Naregal.",
  path: "/about/core-values/",
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Scale,
  HeartHandshake,
  CheckCircle2,
  Heart,
  Award,
  Users,
  Equal,
  Lightbulb,
  Flag,
  Leaf,
  Sparkles,
};

export default function CoreValuesPage() {
  return (
    <>
      <PageBanner
        title="Our Core Values"
        subtitle={aboutContent.coreValuesIntro}
        breadcrumbs={[{ label: "About Us", href: "/about/" }, { label: "Core Values" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((val) => {
              const Icon = iconMap[val.iconName] || Sparkles;
              return (
                <div
                  key={val.id}
                  className="bg-ivory-50 border border-slate-200 rounded-xl p-6 hover:border-gold-500 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-serif text-xl font-bold text-navy-900">{val.title}</h2>
                  </div>
                  <p className="text-slate-600 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 bg-navy-900 text-white rounded-2xl p-8 text-center">
            <h2 className="font-serif text-2xl font-bold mb-3">Our Commitment</h2>
            <p className="text-slate-200 max-w-3xl mx-auto leading-relaxed">
              {aboutContent.commitment}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
