import { getPublicEnv } from "@apex/config";
import { COURIER_PAGES } from "@apex/content";
import { buildSitemapEntries } from "@apex/seo";

export default function sitemap() {
  const env = getPublicEnv("http://localhost:3002");
  return buildSitemapEntries(COURIER_PAGES, env.siteUrl);
}

