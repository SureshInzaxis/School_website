import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { aboutContent } from "@/content/about";

export const metadata = buildPageMetadata({
  title: "About Our School",
  description:
    "Learn about Basaveshwara Primary (CBSE) School, Naregal — established in 2013 under SAVVP Samiti, affiliated to CBSE New Delhi (No. 830645).",
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageBanner
        title="About Our School"
        subtitle="Basaveshwara Primary (CBSE) School, Naregal — Nurturing knowledge, character, and holistic development since 2013."
        breadcrumbs={[{ label: "About Us" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-slate-700 leading-relaxed text-base sm:text-lg">
          <p>{aboutContent.introduction}</p>
          <p>{aboutContent.philosophy}</p>

          <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: "School History & Math", href: "/about/history/" },
              { label: "Our Trust & SAVVP Samiti", href: "/about/trust/" },
              { label: "Vision, Mission & Aim", href: "/about/vision-mission/" },
              { label: "Core Values", href: "/about/core-values/" },
              { label: "Chairman's Message", href: "/about/chairman/" },
              { label: "Principal's Message", href: "/about/principal/" },
              { label: "Board of Directors", href: "/about/management/" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-ivory-50 hover:border-gold-500 font-semibold text-navy-900 transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-saffron-600" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
