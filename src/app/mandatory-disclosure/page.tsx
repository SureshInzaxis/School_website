import { FileText } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { disclosureContent } from "@/content/disclosure";

export const metadata = buildPageMetadata({
  title: "Mandatory Public Disclosure",
  description:
    "CBSE Mandatory Public Disclosure information for Basaveshwara Primary (CBSE) School, Naregal (Affiliation No. 830645).",
  path: "/mandatory-disclosure/",
});

export default function MandatoryDisclosurePage() {
  return (
    <>
      <PageBanner
        title="Mandatory Public Disclosure"
        subtitle="CBSE Appendix IX — General Information & Institutional Records (Affiliation No. 830645)"
        breadcrumbs={[{ label: "Mandatory Disclosure" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy-900 text-white text-sm">
                  <th className="py-3.5 px-5 font-semibold">Information</th>
                  <th className="py-3.5 px-5 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
                {disclosureContent.generalInfo.map((row) => (
                  <tr key={row.label} className="hover:bg-ivory-50">
                    <td className="py-3.5 px-5 font-semibold text-navy-900">{row.label}</td>
                    <td className="py-3.5 px-5">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {disclosureContent.sections.map((section) => (
              <div
                key={section.title}
                className="bg-ivory-50 border border-slate-200 rounded-xl p-7"
              >
                <div className="flex items-center gap-2.5 mb-2">
                  <FileText className="w-5 h-5 text-saffron-600" aria-hidden="true" />
                  <h2 className="font-serif text-xl font-bold text-navy-900">{section.title}</h2>
                </div>
                <p className="text-xs font-medium text-slate-500 mb-4">{section.status}</p>
                <ul className="space-y-2 text-sm text-slate-700">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
