import type { MetadataRoute } from "next";
import { BRAND_CONFIG } from "@/config/brand";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = BRAND_CONFIG.siteUrl.replace(/\/$/, "");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "GoogleOther",
          "OAI-SearchBot",
          "ChatGPT-User",
          "ClaudeBot",
          "PerplexityBot",
        ],
        allow: "/",
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
