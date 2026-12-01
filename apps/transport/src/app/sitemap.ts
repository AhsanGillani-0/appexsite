import { getPublicEnv } from "@apex/config";
import { TRANSPORT_PAGES } from "@apex/content";
import { buildSitemapEntries } from "@apex/seo";

export default function sitemap() {
  const env = getPublicEnv("http://localhost:3003");
  return buildSitemapEntries(TRANSPORT_PAGES, env.siteUrl);
}

