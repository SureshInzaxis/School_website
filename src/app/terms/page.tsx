import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { institutionConfig } from "@/config/institution";

export const metadata = buildPageMetadata({
  title: "Terms of Use",
  description: `Terms of Use for ${institutionConfig.identity.name}, Naregal.`,
  path: "/terms/",
});

export default function TermsPage() {
  return (
    <>
      <PageBanner
        title="Terms of Use"
        subtitle="Draft for institutional review."
        breadcrumbs={[{ label: "Terms of Use" }]}
      />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-slate-700 leading-relaxed">
          <p>
            By accessing the website of {institutionConfig.identity.name}, Naregal, you agree to use
            its informational content solely for lawful, non-commercial, educational, and
            parent/student enquiry purposes.
          </p>
          <p>
            All institutional names, emblems, and official content belong to{" "}
            {institutionConfig.identity.name} and {institutionConfig.identity.management}. While we
            strive to keep all information accurate and up to date, please contact the school office
            for official confirmation of admission schedules, fees, and academic notices.
          </p>
        </div>
      </section>
    </>
  );
}
