import { CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { rteContent } from "@/content/rte";

export const metadata = buildPageMetadata({
  title: "Right to Education (RTE)",
  description:
    "Information on Article 21-A and the Right of Children to Free and Compulsory Education (RTE) Act, 2009.",
  path: "/rte/",
});

export default function RtePage() {
  return (
    <>
      <PageBanner
        title={rteContent.title}
        subtitle={rteContent.subtitle}
        breadcrumbs={[{ label: "Right to Education (RTE)" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-4 text-slate-700 leading-relaxed text-base sm:text-lg">
            {rteContent.overview.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="bg-ivory-50 border border-slate-200 rounded-2xl p-8">
            <h2 className="font-serif text-2xl font-bold text-navy-900 mb-5">
              Key Provisions of the RTE Act, 2009
            </h2>
            <ul className="space-y-3.5">
              {rteContent.provisions.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-slate-700 leading-relaxed">
                  <CheckCircle2
                    className="w-5 h-5 text-saffron-600 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
