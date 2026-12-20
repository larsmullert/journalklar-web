import type { MetadataRoute } from "next";

// Én fælles regel for alle crawlere, også AI-crawlere som GPTBot, ClaudeBot,
// Claude-SearchBot, PerplexityBot og Google-Extended. De følger "*", når de ikke
// er nævnt særskilt. Navngivne grupper ville erstatte "*"-reglen for den bot,
// så /api/ ikke længere var spærret for den.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: "https://www.journalklar.dk/sitemap.xml",
  };
}
