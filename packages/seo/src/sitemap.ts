import type { MetadataRoute } from "next";
import type { PublicEnv } from "@apex/config";
import type { PagePublicationConfig } from "@apex/content";
import { normalizeUrl } from "./metadata.ts";

export function buildSitemapEntries(
  pages: readonly PagePublicationConfig[],
  siteUrl: string,
  extraPaths: readonly string[] = []
): MetadataRoute.Sitemap {
  const urls = new Set<string>();

  for (const page of pages) {
    if (page.published && page.indexable) {
      urls.add(normalizeUrl(siteUrl, page.path));
    }
  }
  for (const extra of extraPaths) {
    urls.add(normalizeUrl(siteUrl, extra));
  }

  return Array.from(urls).map((url) => ({
    url,
    changeFrequency: url === normalizeUrl(siteUrl, "/") ? "weekly" : "monthly",
    priority: url === normalizeUrl(siteUrl, "/") ? 1 : 0.7,
  }));
}

export function buildRobotsConfig(env: PublicEnv): MetadataRoute.Robots {
  if (env.appEnv !== "production") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/design-system"],
    },
    sitemap: normalizeUrl(env.siteUrl, "/sitemap.xml"),
  };
}

