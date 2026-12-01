import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicEnv } from "@apex/config";
import { TRANSPORT_SERVICES } from "@apex/content";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
  normalizeUrl,
  serializeJsonLd,
} from "@apex/seo";
import { CtaBanner, PageHeader, ServiceDetailView } from "@apex/ui";

export function renderTransportServiceMetadata(path: string): Metadata {
  const service = TRANSPORT_SERVICES.find((s) => s.path === path && s.published);
  if (!service) return {};
  return buildPageMetadata({
    title: `${service.title} | Apex Royale Transport`,
    description: service.summary,
    path: service.path,
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
  });
}

export function TransportServicePageTemplate({ path }: { readonly path: string }) {
  const service = TRANSPORT_SERVICES.find((s) => s.path === path && s.published);
  if (!service) notFound();

  const env = getPublicEnv("http://localhost:3003");
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: service.title },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildServiceJsonLd({
              name: service.title,
              description: service.summary,
              providerName: "Apex Royale Transport",
              providerUrl: env.transportUrl,
              url: normalizeUrl(env.siteUrl, service.path),
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(
            buildBreadcrumbJsonLd(
              breadcrumbs.map((b) => ({ label: b.label, href: b.href ?? service.path })),
              env.siteUrl
            )
          ),
        }}
      />
      <PageHeader
        breadcrumbs={breadcrumbs}
        eyebrow={service.eyebrow}
        title={service.title}
        description={service.summary}
      />
      <ServiceDetailView
        service={service}
        boundaryTitle="Operational & Fleet Verification Boundary"
      />
      <CtaBanner
        eyebrow="Transport Coordination"
        title={`Request Quotation for ${service.title}`}
        description="Share your cargo details and preferred schedule so dispatch specialists can evaluate route and equipment alignment."
        primaryCta={{ label: service.ctaLabel, href: service.ctaHref }}
        secondaryCta={{ label: "View Fleet Overview", href: "/fleet" }}
      />
    </>
  );
}

