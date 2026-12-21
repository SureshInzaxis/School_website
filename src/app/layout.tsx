import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { MarqueeBar } from "@/components/layout/MarqueeBar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/shared/JsonLd";
import { institutionConfig } from "@/config/institution";
import { SiteStateProvider } from "@/context/SiteStateContext";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: institutionConfig.seo.defaultTitle,
    template: institutionConfig.seo.titleTemplate,
  },
  description: institutionConfig.seo.defaultDescription,
  keywords: institutionConfig.seo.keywords,
  robots: institutionConfig.seo.isStaging
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": ["School", "EducationalOrganization"],
    name: institutionConfig.identity.name,
    url: institutionConfig.seo.siteUrl,
    foundingDate: String(institutionConfig.identity.establishedYear),
    email: institutionConfig.contact.email,
    telephone: institutionConfig.contact.officePhone,
    address: {
      "@type": "PostalAddress",
      streetAddress: institutionConfig.address.line1,
      addressLocality: institutionConfig.address.city,
      addressRegion: institutionConfig.address.state,
      postalCode: institutionConfig.address.pincode,
      addressCountry: "IN",
    },
    sameAs: Object.values(institutionConfig.socialMedia).filter(Boolean),
  };

  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-white text-slate-800 flex flex-col min-h-screen">
        <SiteStateProvider>
          <JsonLd data={schoolSchema} />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-gold-500 focus:text-navy-950 focus:px-4 focus:py-2 focus:rounded focus:font-semibold"
          >
            Skip to main content
          </a>
          <Header />
          <MarqueeBar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </SiteStateProvider>
      </body>
    </html>
  );
}
