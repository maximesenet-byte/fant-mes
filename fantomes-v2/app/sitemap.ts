import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/commencer", "/resilier", "/lettre-resiliation"];
  return [
    ...pages.map((p) => ({ url: `${SITE_URL}${p}`, changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.8 })),
    ...guides.map((g) => ({ url: `${SITE_URL}/resilier/${g.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
