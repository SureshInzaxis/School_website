import type { Metadata } from "next";
import { institutionConfig } from "./institution";

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
}: PageMetadataOptions): Metadata {
  const normalizedPath = path.endsWith("/") ? path : `${path}/`;
  const canonicalUrl = `${institutionConfig.seo.siteUrl}${normalizedPath === "//" ? "/" : normalizedPath}`;

  return {
    title,
    description,
    keywords: [...institutionConfig.seo.keywords, ...keywords],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: institutionConfig.seo.isStaging
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: institutionConfig.identity.name,
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}
