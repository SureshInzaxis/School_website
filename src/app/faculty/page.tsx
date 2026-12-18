import { PageBanner } from "@/components/shared/PageBanner";
import { FacultyDirectory } from "@/components/faculty/FacultyDirectory";
import { buildPageMetadata } from "@/config/seo";
import { facultyStaff, staffCategories } from "@/content/faculty";

export const metadata = buildPageMetadata({
  title: "Faculty & Staff Directory",
  description:
    "Meet the dedicated teaching, administrative, support, and transportation staff of Basaveshwara Primary (CBSE) School, Naregal.",
  path: "/faculty/",
});

export default function FacultyPage() {
  return (
    <>
      <PageBanner
        title="Faculty & Staff"
        subtitle="Subject-specialized, qualified, experienced, and dedicated educators and staff committed to student welfare."
        breadcrumbs={[
          { label: "Academics", href: "/academics/" },
          { label: "Faculty & Staff" },
        ]}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FacultyDirectory staff={facultyStaff} categories={staffCategories} />
        </div>
      </section>
    </>
  );
}
