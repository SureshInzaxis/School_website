import {
  BookOpen,
  Bus,
  FlaskConical,
  Monitor,
  Music,
  ShieldCheck,
  Sparkles,
  Trophy,
} from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { facilitiesContent, facilityNotes } from "@/content/facilities";

export const metadata = buildPageMetadata({
  title: "Infrastructure & Facilities",
  description:
    "Explore the Science Lab, 20-computer Computer Lab, Library, Sports, Music, Transportation, and Safety facilities at Basaveshwara Primary (CBSE) School, Naregal.",
  path: "/facilities/",
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FlaskConical,
  Monitor,
  BookOpen,
  Trophy,
  Music,
  Bus,
  ShieldCheck,
  Sparkles,
};

export default function FacilitiesPage() {
  return (
    <>
      <PageBanner
        title="Infrastructure & Facilities"
        subtitle="Thoughtfully equipped learning spaces supporting academics, physical fitness, creativity, and student safety."
        breadcrumbs={[{ label: "Facilities" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilitiesContent.map((item) => {
              const Icon = iconMap[item.iconName] || Sparkles;
              return (
                <div
                  key={item.id}
                  className="bg-ivory-50 border border-slate-200 rounded-xl p-7 flex gap-5"
                >
                  <div className="w-12 h-12 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-2">
                      <h2 className="font-serif text-xl font-bold text-navy-900">{item.title}</h2>
                      {item.highlight && (
                        <span className="text-xs font-semibold bg-gold-100 text-navy-900 px-2.5 py-0.5 rounded-full">
                          {item.highlight}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 bg-navy-900 text-white rounded-xl p-6 text-center text-sm sm:text-base">
            <strong>Note on Residential Facilities:</strong> {facilityNotes.hostelNote}
          </div>
        </div>
      </section>
    </>
  );
}
