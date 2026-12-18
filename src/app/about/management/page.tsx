import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { boardOfDirectors } from "@/content/management";

export const metadata = buildPageMetadata({
  title: "Board of Directors",
  description:
    "Management and Board of Directors of Basaveshwara Primary (CBSE) School, Naregal under SAVVP Samiti.",
  path: "/about/management/",
});

export default function ManagementPage() {
  return (
    <>
      <PageBanner
        title="Board of Directors"
        subtitle="Governing body guiding Basaveshwara Primary (CBSE) School under SAVVP Samiti."
        breadcrumbs={[{ label: "About Us", href: "/about/" }, { label: "Board of Directors" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="overflow-x-auto border border-slate-200 rounded-xl shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-navy-900 text-white text-sm">
                  <th className="py-3.5 px-4 font-semibold">Sl. No.</th>
                  <th className="py-3.5 px-4 font-semibold">Name</th>
                  <th className="py-3.5 px-4 font-semibold">Designation</th>
                  <th className="py-3.5 px-4 font-semibold">Qualification</th>
                  <th className="py-3.5 px-4 font-semibold">Occupation</th>
                  <th className="py-3.5 px-4 font-semibold">Term</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm text-slate-700">
                {boardOfDirectors.map((member) => (
                  <tr key={member.slNo} className="hover:bg-ivory-50 transition-colors">
                    <td className="py-3.5 px-4 font-medium text-navy-900">{member.slNo}</td>
                    <td className="py-3.5 px-4 font-semibold text-navy-900">{member.name}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block bg-gold-100 text-navy-900 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                        {member.designation}
                      </span>
                    </td>
                    <td className="py-3.5 px-4">{member.qualification || "—"}</td>
                    <td className="py-3.5 px-4">{member.occupation || "—"}</td>
                    <td className="py-3.5 px-4">{member.term || "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
