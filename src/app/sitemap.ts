import type { MetadataRoute } from "next";
import { institutionConfig } from "@/config/institution";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = institutionConfig.seo.siteUrl;
  const routes = [
    "/",
    "/about/",
    "/about/history/",
    "/about/trust/",
    "/about/vision-mission/",
    "/about/core-values/",
    "/about/chairman/",
    "/about/principal/",
    "/about/management/",
    "/academics/",
    "/academics/methodology/",
    "/academics/calendar/",
    "/faculty/",
    "/admissions/",
    "/facilities/",
    "/rte/",
    "/mandatory-disclosure/",
    "/contact/",
    "/privacy-policy/",
    "/terms/",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
