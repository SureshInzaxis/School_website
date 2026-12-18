import type { MetadataRoute } from "next";
import { institutionConfig } from "@/config/institution";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  if (institutionConfig.seo.isStaging) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${institutionConfig.seo.siteUrl}/sitemap.xml`,
  };
}
