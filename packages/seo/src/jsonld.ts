import type { PublicEnv } from "@apex/config";
import type { DivisionId, FaqEntry } from "@apex/content";

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildGroupOrganizationJsonLd(env: PublicEnv) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Apex Royale Group",
    url: env.groupUrl,
    subOrganization: [
      {
        "@type": "Organization",
        name: "Apex Royale Consultant",
        url: env.consultantUrl,
      },
      {
        "@type": "Organization",
        name: "Apex Royale Courier",
        url: env.courierUrl,
      },
      {
        "@type": "Organization",
        name: "Apex Royale Transport",
        url: env.transportUrl,
      },
    ],
  };
}

export function buildDivisionOrganizationJsonLd(
  division: Exclude<DivisionId, "group">,
  name: string,
  description: string,
  env: PublicEnv
) {
  const urlMap = {
    consultant: env.consultantUrl,
    courier: env.courierUrl,
    transport: env.transportUrl,
  } as const;

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name,
    description,
    url: urlMap[division],
    parentOrganization: {
      "@type": "Organization",
      name: "Apex Royale Group",
      url: env.groupUrl,
    },
  };
}

export function buildWebSiteJsonLd(name: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name,
    url,
    inLanguage: "en",
  };
}

export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<{ readonly label: string; readonly href: string }>,
  siteUrl: string
) {
  const cleanBase = siteUrl.replace(/\/+$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.label,
      item: item.href.startsWith("http")
        ? item.href
        : `${cleanBase}${item.href === "/" ? "" : item.href}`,
    })),
  };
}

export function buildServiceJsonLd(input: {
  readonly name: string;
  readonly description: string;
  readonly providerName: string;
  readonly providerUrl: string;
  readonly url: string;
  readonly areaServed?: readonly string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.url,
    provider: {
      "@type": "Organization",
      name: input.providerName,
      url: input.providerUrl,
    },
    ...(input.areaServed ? { areaServed: input.areaServed } : {}),
  };
}

export function buildArticleJsonLd(input: {
  readonly title: string;
  readonly description: string;
  readonly url: string;
  readonly publisherName: string;
  readonly publisherUrl: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    mainEntityOfPage: input.url,
    publisher: {
      "@type": "Organization",
      name: input.publisherName,
      url: input.publisherUrl,
    },
  };
}

export function buildFaqJsonLd(faqs: readonly FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

