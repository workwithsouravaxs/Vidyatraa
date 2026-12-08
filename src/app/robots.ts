import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/** Configure search crawler rules and sitemap location. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin",
          "/auth",
          "/dashboard",
          "/documents",
          "/parent",
          "/performance",
          "/profile",
          "/scholarships/view",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
