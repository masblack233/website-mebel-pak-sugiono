import type { MetadataRoute } from "next";
import { profilUsaha } from "@/content/profil";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${profilUsaha.urlSitus}/sitemap.xml`,
  };
}
