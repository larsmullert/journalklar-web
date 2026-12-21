import type { MetadataRoute } from "next";
import { getAllArticles } from "@/lib/blog";
import { sidedatoer } from "@/lib/sidedatoer";

const base = "https://www.journalklar.dk";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = getAllArticles();
  const articleUrls = articles.map((article) => ({
    url: `${base}/blog/${article.slug}`,
    lastModified: new Date(article.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  return [
    {
      url: `${base}/`,
      lastModified: new Date(sidedatoer.forside),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${base}/blog`,
      lastModified: new Date(sidedatoer.blog),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...articleUrls,
    {
      url: `${base}/saadan-virker-journalklar`,
      lastModified: new Date(sidedatoer.saadanVirker),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${base}/om`,
      lastModified: new Date(sidedatoer.om),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/tilgang`,
      lastModified: new Date(sidedatoer.tilgang),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/sikkerhed`,
      lastModified: new Date(sidedatoer.sikkerhed),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${base}/faq`,
      lastModified: new Date(sidedatoer.faq),
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: `${base}/cookiepolitik`,
      lastModified: new Date(sidedatoer.cookiepolitik),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/privatlivspolitik`,
      lastModified: new Date(sidedatoer.privatlivspolitik),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/databehandleraftale`,
      lastModified: new Date(sidedatoer.databehandleraftale),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/handelsbetingelser`,
      lastModified: new Date(sidedatoer.handelsbetingelser),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/ai-journalforingsvaerktoj-sammenligning`,
      lastModified: new Date(sidedatoer.sammenligning),
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
