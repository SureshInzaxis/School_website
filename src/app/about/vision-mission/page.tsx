import { Compass, Target, Award } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { aboutContent } from "@/content/about";

export const metadata = buildPageMetadata({
  title: "Vision, Mission & Aim",
  description:
    "Our guiding vision, mission, and aim at Basaveshwara Primary (CBSE) School, Naregal.",
  path: "/about/vision-mission/",
});

export default function VisionMissionPage() {
  const items = [
    { ...aboutContent.vision, icon: Compass },
    { ...aboutContent.mission, icon: Target },
    { ...aboutContent.aim, icon: Award },
  ];

  return (
    <>
      <PageBanner
        title="Vision, Mission & Aim"
        subtitle="The guiding principles that shape our academic and moral culture."
        breadcrumbs={[{ label: "About Us", href: "/about/" }, { label: "Vision, Mission & Aim" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-ivory-50 border border-slate-200 rounded-xl p-8 flex flex-col"
              >
                <div className="w-12 h-12 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center mb-5">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-2xl font-bold text-navy-900 mb-3">{item.title}</h2>
                <p className="text-slate-700 leading-relaxed">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
