import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { institutionConfig } from "@/config/institution";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${institutionConfig.identity.name}, Naregal.`,
  path: "/privacy-policy/",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner
        title="Privacy Policy"
        subtitle="Draft for institutional review — reflects static website operation."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 text-slate-700 leading-relaxed">
          <p>
            {institutionConfig.identity.name}, Naregal operates this website as a static,
            informational portal. We do not collect, store, or process personal data on any
            database or backend server through this website.
          </p>
          <p>
            When you use the WhatsApp enquiry feature, phone links, email links, or external links
            (such as Google Maps, Facebook, Instagram, YouTube, or the Academic Calendar PDF), you
            are interacting directly with those respective third-party services under their privacy
            policies.
          </p>
          <p>
            For any questions regarding this policy, please contact{" "}
            <a
              href={`mailto:${institutionConfig.contact.email}`}
              className="text-navy-900 font-semibold underline"
            >
              {institutionConfig.contact.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
