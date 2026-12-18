import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="py-24 bg-ivory-50 text-center px-4">
      <div className="max-w-xl mx-auto">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-saffron-600 mb-3">
          404 — Page Not Found
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-navy-900 mb-4">
          We couldn&apos;t find that page
        </h1>
        <p className="text-slate-600 mb-8">
          The page you are looking for may have been moved or does not exist. Please return to the
          homepage or use the navigation menu above.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-navy-900 hover:bg-navy-800 text-white font-semibold px-6 py-3 rounded transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Homepage</span>
        </Link>
      </div>
    </section>
  );
}
