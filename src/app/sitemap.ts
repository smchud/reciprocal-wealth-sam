import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { videos } from "@/data/videos";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const routes = [
    "",
    "/why-reciprocal",
    "/who-we-are",
    "/faqs",
    "/talk-to-us",
    "/disclosures",
    "/privacy-policy",
    "/terms-of-use",
    "/fee-schedule",
    ...(videos.length > 0 ? ["/videos"] : []),
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));
}
