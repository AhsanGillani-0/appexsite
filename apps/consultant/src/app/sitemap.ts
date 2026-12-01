import { getPublicEnv } from "@apex/config";
import { CONSULTANT_PAGES } from "@apex/content";
import { buildSitemapEntries } from "@apex/seo";

export default function sitemap() {
  const env = getPublicEnv("http://localhost:3001");
  return buildSitemapEntries(CONSULTANT_PAGES, env.siteUrl);
}

