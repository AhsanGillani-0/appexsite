import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicEnv } from "@apex/config";
import { COURIER_SERVICES } from "@apex/content";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
  normalizeUrl,
  serializeJsonLd,
} from "@apex/seo";
import { CtaBanner, PageHeader, ServiceDetailView } from "@apex/ui";

export function renderCourierServiceMetadata(path: string): Metadata {
  const service = COURIER_SERVICES.find((s) => s.path === path && s.published);
  if (!service) return {};
  return buildPageMetadata({
    title: `${service.title} | Apex Royale Courier`,
    description: service.summary,
    path: service.path,
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
  });
}

export function CourierServicePageTemplate({ path }: { readonly path: string }) {
  const service = COURIER_SERVICES.find((s) => s.path === path && s.published);
  if (!service) notFound();

  const env = getPublicEnv("http://localhost:3002");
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
              providerName: "Apex Royale Courier",
              providerUrl: env.courierUrl,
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
        boundaryTitle="Quotation & Delivery Accuracy Policy"
      />
      <CtaBanner
        eyebrow="Dispatch Coordination"
        title={`Initiate a ${service.title} Request`}
        description="Submit shipment dimensions or request pickup scheduling directly."
        primaryCta={{ label: service.ctaLabel, href: service.ctaHref }}
        secondaryCta={{ label: "Pickup Request", href: "/pickup-request" }}
      />
    </>
  );
}

