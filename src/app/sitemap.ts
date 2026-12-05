import type { MetadataRoute } from "next";
import { TOOLS } from "@/data/tools";
import { GUIDES } from "@/data/guides";
import { EXAM_PRESETS, SITE_CONFIG } from "@/lib/presets";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl;
  const now = new Date();

  const staticPages = [
    "",
    "/exams",
    "/guide",
    "/about",
    "/contact",
    "/privacy",
    "/disclaimer",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.7,
  }));

  const toolPages = TOOLS.map((tool) => ({
    url: `${baseUrl}${tool.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const examPages = EXAM_PRESETS.map((exam) => ({
    url: `${baseUrl}/${exam.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const guidePages = GUIDES.map((guide) => ({
    url: `${baseUrl}/guide/${guide.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticPages, ...toolPages, ...examPages, ...guidePages];
}
