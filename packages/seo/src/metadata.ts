import type { Metadata } from "next";
import type { PublicEnv } from "@apex/config";

export interface BuildMetadataInput {
  readonly title: string;
  readonly description: string;
  readonly path: string;
  readonly env: PublicEnv;
  readonly siteName: string;
  readonly indexable?: boolean;
  readonly ogImagePath?: string;
}

export function normalizeUrl(baseUrl: string, path: string): string {
  const cleanBase = baseUrl.replace(/\/+$/, "");
  const cleanPath = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `${cleanBase}${cleanPath || "/"}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  env,
  siteName,
  indexable = true,
  ogImagePath = "/opengraph-image",
}: BuildMetadataInput): Metadata {
  const canonicalUrl = normalizeUrl(env.siteUrl, path);
  const allowIndex = env.appEnv === "production" && indexable;

  return {
    metadataBase: new URL(env.siteUrl),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName,
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: normalizeUrl(env.siteUrl, ogImagePath),
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [normalizeUrl(env.siteUrl, ogImagePath)],
    },
    ...(env.gscVerification
      ? { verification: { google: env.gscVerification } }
      : {}),
  };
}

