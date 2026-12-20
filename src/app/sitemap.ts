// src/app/sitemap.ts
import { MetadataRoute } from "next";
import { industryCases } from "@/industryCases";
import { businessCases } from "@/businessCases";
import { articlesUpdated, harnessTechCardPath } from "@/articleAssets";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://complexmedia.ru";
  const lastModified = new Date("2026-08-11");
  const seoLastModified = new Date("2026-09-22");

  const articleLinksModified = new Date(articlesUpdated);

  const landingModified = new Date("2026-12-20");
  const updatedSolutions = new Set(["corporate-knowledge-base", "ai-implementation"]);

  return [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/services/web-development`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-bots`,
      lastModified: landingModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/voice-ai-consultant`,
      lastModified: landingModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-agents`,
      lastModified: landingModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-sales-automation`,
      lastModified: landingModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/executive-ai-assistant`,
      lastModified: landingModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-consulting`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/digital-asset`,
      lastModified: landingModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services/ai-platform`,
      lastModified: landingModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/solutions`,
      lastModified: seoLastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...[
      "ai-sales-automation",
      "corporate-knowledge-base",
      "executive-ai-assistant",
      "crm-ai-agents",
      "voice-ai-consultant",
      "ai-implementation",
      "ai-support-agent",
    ].map((slug) => ({
      url: `${baseUrl}/solutions/${slug}`,
      lastModified: updatedSolutions.has(slug) ? landingModified : seoLastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/articles`,
      lastModified: articleLinksModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/articles/ai-implementation-business`,
      lastModified: articleLinksModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/articles/ai-for-sales`,
      lastModified: articleLinksModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/articles/corporate-knowledge-base`,
      lastModified: articleLinksModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/articles/ai-agent-vs-chatbot`,
      lastModified: articleLinksModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}${harnessTechCardPath}`,
      lastModified: articleLinksModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cases`,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    ...industryCases.map((item) => ({
      url: `${baseUrl}/cases/${item.slug}`,
      lastModified: landingModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...businessCases.map((item) => ({
      url: `${baseUrl}/cases/${item.slug}`,
      lastModified: item.slug === "cosmetology-clinic" ? landingModified : lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    // Добавьте сюда /portfolio, когда включите его
  ];
}
