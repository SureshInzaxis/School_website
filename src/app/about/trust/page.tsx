import { CheckCircle2 } from "lucide-react";
import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { trustContent } from "@/content/trust";

export const metadata = buildPageMetadata({
  title: "Our Trust & SAVVP Samiti",
  description:
    "Shri Annadana Vijay Vidya Prasarak Samiti (SAVVP Samiti) — bringing education to rural and underprivileged communities across Karnataka.",
  path: "/about/trust/",
});

export default function TrustPage() {
  return (
    <>
      <PageBanner
        title="Our Trust & Samiti"
        subtitle={trustContent.name}
        breadcrumbs={[{ label: "About Us", href: "/about/" }, { label: "Our Trust & Samiti" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <blockquote className="bg-navy-900 text-white rounded-xl p-6 font-serif text-xl italic text-center border-b-4 border-gold-500">
            &ldquo;{trustContent.motto}&rdquo;
          </blockquote>

          <div className="space-y-4 text-slate-700 leading-relaxed text-base sm:text-lg">
            {trustContent.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="bg-ivory-50 border border-slate-200 rounded-2xl p-8">
            <h2 className="font-serif text-2xl font-bold text-navy-900 mb-4">
              Institutions Administered by SAVVP Samiti
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {trustContent.institutionsAdministered.map((inst) => (
                <li key={inst} className="flex items-center gap-2.5 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                  <span>{inst}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-serif text-2xl font-bold text-navy-900 mb-5">
              Spiritual Leadership &amp; Trust Heritage
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <div
                  key={num}
                  className="bg-ivory-50 border border-slate-200 rounded-xl overflow-hidden p-2"
                >
                  <img
                    src={`/images/trust/trust-${num}.jpeg`}
                    alt="Halakere Samsthan Math & SAVVP Samiti Spiritual Leadership"
                    className="w-full h-48 object-contain rounded-lg bg-white"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
