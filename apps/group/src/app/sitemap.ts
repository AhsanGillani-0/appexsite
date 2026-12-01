import { getPublicEnv } from "@apex/config";
import { GROUP_INSIGHTS, GROUP_PAGES } from "@apex/content";
import { buildSitemapEntries } from "@apex/seo";

export default function sitemap() {
  const env = getPublicEnv("http://localhost:3000");
  const insightPaths = GROUP_INSIGHTS.filter((a) => a.published).map(
    (a) => `/insights/${a.slug}`
  );
  return buildSitemapEntries(GROUP_PAGES, env.siteUrl, insightPaths);
}

