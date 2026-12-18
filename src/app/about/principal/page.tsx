import { PageBanner } from "@/components/shared/PageBanner";
import { buildPageMetadata } from "@/config/seo";
import { leadershipContent } from "@/content/leadership";

export const metadata = buildPageMetadata({
  title: "Principal's Message",
  description: `Message from ${leadershipContent.principal.name}, Principal of Basaveshwara Primary (CBSE) School, Naregal.`,
  path: "/about/principal/",
});

export default function PrincipalPage() {
  const { principal } = leadershipContent;

  return (
    <>
      <PageBanner
        title="Principal's Message"
        subtitle={`${principal.name} — ${principal.designation}`}
        breadcrumbs={[{ label: "About Us", href: "/about/" }, { label: "Principal's Message" }]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-ivory-50 border border-slate-200 rounded-2xl p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 mb-8 pb-8 border-b border-slate-200">
              <img
                src="/images/leadership/principal.jpeg"
                alt={`${principal.name} — ${principal.designation}`}
                width={176}
                height={208}
                className="w-40 h-48 sm:w-44 sm:h-52 rounded-xl object-cover object-top shrink-0 border-4 border-gold-500 shadow-md bg-white"
              />
              <div className="text-center sm:text-left">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-navy-900">
                  {principal.name}
                </h2>
                <p className="text-saffron-600 font-semibold mt-1">{principal.designation}</p>
                <p className="text-sm text-slate-600 mt-0.5">{principal.institution}</p>
              </div>
            </div>

            <blockquote className="font-serif italic text-xl text-navy-900 border-l-4 border-gold-500 pl-5 mb-8">
              &ldquo;{principal.quote}&rdquo;
            </blockquote>

            <div className="space-y-4 text-slate-700 leading-relaxed text-base sm:text-lg">
              {principal.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
