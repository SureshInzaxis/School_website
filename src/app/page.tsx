import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bus,
  Calendar,
  CheckCircle2,
  Clock,
  Compass,
  Equal,
  Flag,
  FlaskConical,
  GraduationCap,
  Heart,
  HeartHandshake,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  MessageCircle,
  Monitor,
  Music,
  Phone,
  Scale,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { institutionConfig } from "@/config/institution";
import { buildPageMetadata } from "@/config/seo";
import { aboutContent, coreValues } from "@/content/about";
import { academicProgrammes } from "@/content/academics";
import { leadershipContent } from "@/content/leadership";
import { facilitiesContent } from "@/content/facilities";
import { SectionHeading } from "@/components/shared/SectionHeading";

export const metadata = buildPageMetadata({
  title: "Basaveshwara Primary (CBSE) School, Naregal | CBSE Affiliation No. 830645",
  description: institutionConfig.seo.defaultDescription,
  path: "/",
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck,
  Scale,
  HeartHandshake,
  CheckCircle2,
  Heart,
  Award,
  Users,
  Equal,
  Lightbulb,
  Flag,
  Leaf,
  Sparkles,
  FlaskConical,
  Monitor,
  BookOpen,
  Trophy,
  Music,
  Bus,
};

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Banner */}
      <section className="relative bg-navy-900 text-white overflow-hidden border-b-4 border-gold-500">
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 15% 25%, #C49A48 1.5px, transparent 1.5px), radial-gradient(circle at 85% 75%, #C49A48 1.5px, transparent 1.5px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex flex-wrap items-center gap-2.5 bg-navy-800/90 border border-gold-500/40 rounded-full px-4 py-1.5 text-xs sm:text-sm text-gold-400 font-medium mb-6">
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>CBSE Affiliation No. {institutionConfig.affiliation.affiliationNumber}</span>
              <span className="text-slate-400">&bull;</span>
              <span>Est. {institutionConfig.identity.establishedYear}</span>
              <span className="text-slate-400">&bull;</span>
              <span>{institutionConfig.identity.classesOffered}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
              {institutionConfig.identity.name}
            </h1>
            <p className="mt-3 font-serif text-xl sm:text-2xl text-gold-400 italic">
              {institutionConfig.identity.tagline}
            </p>
            <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
              Managed by {institutionConfig.identity.management}, Naregal. Providing value-based,
              holistic CBSE education in Gadag District, Karnataka, nurturing academic excellence,
              character, and responsible citizenship.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/admissions/"
                className="inline-flex items-center gap-2 bg-saffron-600 hover:bg-saffron-500 text-white font-semibold px-7 py-3.5 rounded transition-colors shadow-lg"
              >
                <span>Admission Enquiry</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-7 py-3.5 rounded transition-colors"
              >
                <span>Explore Our School</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="bg-navy-950/70 border border-gold-500/40 rounded-2xl p-8 text-center max-w-xs w-full shadow-2xl">
              <img
                src={institutionConfig.branding.logoPath}
                alt={institutionConfig.branding.logoAlt}
                width={120}
                height={120}
                className="w-28 h-28 mx-auto mb-5"
              />
              <p className="font-serif text-lg font-bold text-white">
                {institutionConfig.identity.management}
              </p>
              <p className="text-xs uppercase tracking-[0.18em] text-gold-400 mt-1">
                Naregal, Karnataka
              </p>
              <div className="mt-5 pt-5 border-t border-navy-800 text-xs text-slate-300 space-y-1">
                <p>&ldquo;Nothing is holier than knowledge&rdquo;</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Institution Highlights */}
      <section aria-label="Institution Highlights" className="bg-ivory-50 border-b border-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: "Established", value: "2013", icon: Calendar },
              { label: "Academic Classes", value: "Classes I – X", icon: GraduationCap },
              { label: "CBSE Affiliation", value: "No. 830645", icon: Award },
              { label: "Computer Laboratory", value: "20 Computers", icon: Monitor },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="bg-white border border-slate-200/80 rounded-xl p-6 flex items-center gap-4 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-serif text-xl sm:text-2xl font-bold text-navy-900">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Welcome to Our School */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Welcome to Our Institution"
              title="A Legacy of Learning & Character"
              align="left"
            />
            <p className="text-slate-700 leading-relaxed text-base sm:text-lg mb-4">
              {aboutContent.introduction}
            </p>
            <p className="text-slate-600 leading-relaxed mb-8">{aboutContent.philosophy}</p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/about/"
                className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded transition-colors"
              >
                <span>Read More About Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about/history/"
                className="inline-flex items-center gap-2 border border-navy-900 text-navy-900 hover:bg-ivory-50 font-semibold px-6 py-3 rounded transition-colors"
              >
                <span>Our Heritage &amp; Math</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-ivory-50 border border-gold-500/30 rounded-2xl p-8">
            <h3 className="font-serif text-xl font-bold text-navy-900 mb-4">
              Institutional Overview
            </h3>
            <dl className="space-y-3.5 text-sm">
              <div className="flex justify-between gap-4 pb-2.5 border-b border-slate-200">
                <dt className="text-slate-500">Management</dt>
                <dd className="font-semibold text-navy-900 text-right">SAVVP Samiti</dd>
              </div>
              <div className="flex justify-between gap-4 pb-2.5 border-b border-slate-200">
                <dt className="text-slate-500">Affiliation</dt>
                <dd className="font-semibold text-navy-900 text-right">CBSE, New Delhi (830645)</dd>
              </div>
              <div className="flex justify-between gap-4 pb-2.5 border-b border-slate-200">
                <dt className="text-slate-500">Chairman</dt>
                <dd className="font-semibold text-navy-900 text-right">
                  Mr. Ravindranath Doddameti
                </dd>
              </div>
              <div className="flex justify-between gap-4 pb-2.5 border-b border-slate-200">
                <dt className="text-slate-500">Principal</dt>
                <dd className="font-semibold text-navy-900 text-right">Mr. B. H. Bandihal</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-slate-500">Classes Offered</dt>
                <dd className="font-semibold text-navy-900 text-right">Classes I to X</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 5. Academic Programmes */}
      <section className="py-16 sm:py-20 bg-ivory-50 border-y border-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Academics"
            title="Academic Programmes"
            subtitle="Structured CBSE curriculum designed for foundational, middle, and secondary stages."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {academicProgrammes.map((prog) => (
              <div
                key={prog.id}
                className="bg-white border border-slate-200 rounded-xl p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <span className="inline-block self-start text-xs font-semibold uppercase tracking-wider bg-gold-100 text-navy-900 px-3 py-1 rounded-full mb-4">
                  {prog.classes}
                </span>
                <h3 className="font-serif text-2xl font-bold text-navy-900 mb-3">{prog.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{prog.description}</p>
                <div className="mb-6 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                    Key Subjects
                  </p>
                  <ul className="space-y-1.5 text-sm text-slate-700">
                    {prog.subjects.slice(0, 6).map((subj) => (
                      <li key={subj} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0" />
                        <span>{subj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={`/academics/#${prog.id}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-saffron-600 hover:text-saffron-500"
                >
                  <span>View Full Curriculum</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Vision, Mission & Aim */}
      <section className="py-16 sm:py-20 bg-navy-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Guiding Philosophy"
            title="Vision, Mission & Aim"
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { ...aboutContent.vision, icon: Compass },
              { ...aboutContent.mission, icon: Target },
              { ...aboutContent.aim, icon: Award },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-navy-950/60 border border-gold-500/30 rounded-xl p-8"
                >
                  <div className="w-12 h-12 rounded-lg bg-gold-500/15 text-gold-400 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Leadership Messages */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Leadership"
            title="Messages from Our Leaders"
            subtitle="Guiding Basaveshwara Primary (CBSE) School with vision, dedication, and care."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                ...leadershipContent.chairman,
                photo: "/images/leadership/chairman.jpeg",
                href: "/about/chairman/",
              },
              {
                ...leadershipContent.principal,
                photo: "/images/leadership/principal.jpeg",
                href: "/about/principal/",
              },
            ].map((leader) => (
              <div
                key={leader.name}
                className="bg-ivory-50 border border-slate-200 rounded-xl p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-5">
                    <img
                      src={leader.photo}
                      alt={`${leader.name} — ${leader.designation}`}
                      width={96}
                      height={112}
                      className="w-24 h-28 rounded-xl object-cover object-top shrink-0 border-2 border-gold-500 shadow-sm bg-white"
                    />
                    <div>
                      <h3 className="font-serif text-xl font-bold text-navy-900">{leader.name}</h3>
                      <p className="text-sm font-medium text-saffron-600">{leader.designation}</p>
                    </div>
                  </div>
                  <blockquote className="font-serif italic text-navy-900 text-base mb-4 border-l-2 border-gold-500 pl-4">
                    &ldquo;{leader.quote}&rdquo;
                  </blockquote>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{leader.preview}</p>
                </div>
                <Link
                  href={leader.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-saffron-600 transition-colors"
                >
                  <span>Read Complete Message</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Infrastructure & Facilities */}
      <section className="py-16 sm:py-20 bg-ivory-50 border-y border-ivory-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Campus & Infrastructure"
            title="Facilities for Holistic Growth"
            subtitle="Supporting academic inquiry, physical fitness, creativity, and student safety."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilitiesContent.map((facility) => {
              const Icon = iconMap[facility.iconName] || Sparkles;
              return (
                <div
                  key={facility.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-lg bg-navy-900 text-gold-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{facility.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Core Values */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Character & Ethics"
            title="Our 12 Core Values"
            subtitle={aboutContent.coreValuesIntro}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {coreValues.map((val) => {
              const Icon = iconMap[val.iconName] || Sparkles;
              return (
                <div
                  key={val.id}
                  className="border border-slate-200 rounded-xl p-5 hover:border-gold-500 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-2.5">
                    <Icon className="w-5 h-5 text-saffron-600 shrink-0" aria-hidden="true" />
                    <h3 className="font-serif text-base font-bold text-navy-900">{val.title}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 12. Admission Enquiry Banner */}
      <section className="py-14 bg-saffron-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-100 mb-2">
              Admissions Enquiry
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold">
              Enquire About Admissions for Classes I to X
            </h2>
            <p className="mt-2 text-white/90 text-base">
              Call our Admission Enquiry Desk at{" "}
              <span className="font-bold">{institutionConfig.contact.admissionEnquiry}</span> or
              connect via WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={`tel:${institutionConfig.contact.admissionEnquiry.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 bg-white text-navy-900 hover:bg-ivory-50 font-semibold px-5 py-3 rounded transition-colors"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={`https://wa.me/${institutionConfig.contact.whatsappPrimary}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-5 py-3 rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/admissions/"
              className="inline-flex items-center gap-2 border border-white/60 hover:bg-white/10 text-white font-semibold px-5 py-3 rounded transition-colors"
            >
              <span>Admission Information</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 13. Contact & Location */}
      <section className="py-16 sm:py-20 bg-ivory-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Visit Us"
            title="Contact & Location"
            subtitle="We welcome parents and visitors to our campus during office hours."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white border border-slate-200 rounded-xl p-7">
              <MapPin className="w-6 h-6 text-saffron-600 mb-3" aria-hidden="true" />
              <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">School Address</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {institutionConfig.address.fullAddress}
              </p>
              <a
                href={institutionConfig.integrations.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-saffron-600"
              >
                <span>Get Directions on Google Maps</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-7">
              <Phone className="w-6 h-6 text-saffron-600 mb-3" aria-hidden="true" />
              <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">Phone &amp; Email</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Office: {institutionConfig.contact.officePhone}</li>
                <li>Additional: {institutionConfig.contact.additionalPhone}</li>
                <li>Landline: {institutionConfig.contact.landline}</li>
                <li>Admission: {institutionConfig.contact.admissionEnquiry}</li>
                <li className="pt-1 flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-navy-900" aria-hidden="true" />
                  <a
                    href={`mailto:${institutionConfig.contact.email}`}
                    className="text-navy-900 font-medium hover:text-saffron-600"
                  >
                    {institutionConfig.contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-7">
              <Clock className="w-6 h-6 text-saffron-600 mb-3" aria-hidden="true" />
              <h3 className="font-serif text-lg font-bold text-navy-900 mb-2">Working Hours</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>{institutionConfig.timings.schoolWeekdays}</li>
                <li>{institutionConfig.timings.schoolSaturday}</li>
                <li className="pt-2 font-medium text-navy-900">
                  Office: {institutionConfig.timings.officeHours}
                </li>
                <li>Lunch Break: {institutionConfig.timings.lunchBreak}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
