import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { stories } from "@/data/stories";
import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/about",
    "/about/history",
    "/about/founder",
    "/about/team",
    "/about/ambassadors",
    "/about/reports",
    "/projects",
    "/impact",
    "/get-involved",
    "/donate",
    "/stories",
    "/contact",
  ];

  return [
    ...staticRoutes.map((path) => ({
      url: `${siteConfig.url}${path || "/"}`,
      lastModified: now,
      changeFrequency: (path === "" ? "weekly" : "monthly") as "weekly" | "monthly",
      priority: path === "" ? 1 : 0.7,
    })),
    ...projects.map((project) => ({
      url: `${siteConfig.url}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...stories.map((story) => ({
      url: `${siteConfig.url}/stories/${story.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
