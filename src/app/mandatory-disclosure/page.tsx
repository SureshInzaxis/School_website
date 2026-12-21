import { PageBanner } from "@/components/shared/PageBanner";
import { DisclosureDocumentsTable } from "@/components/disclosure/DisclosureDocumentsTable";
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

          <DisclosureDocumentsTable />
        </div>
      </section>
    </>
  );
}
