import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_SERVICES } from "@apex/content";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
  normalizeUrl,
  serializeJsonLd,
} from "@apex/seo";
import { CtaBanner, PageHeader, ServiceDetailView, type BreadcrumbItem } from "@apex/ui";

export function renderConsultantServiceMetadata(path: string): Metadata {
  const service = CONSULTANT_SERVICES.find((s) => s.path === path && s.published);
  if (!service) return {};
  return buildPageMetadata({
    title: `${service.title} | Apex Royale Consultant`,
    description: service.summary,
    path: service.path,
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
  });
}

export function ConsultantServicePageTemplate({
  path,
  parentBreadcrumb,
}: {
  readonly path: string;
  readonly parentBreadcrumb: { readonly label: string; readonly href: string };
}) {
  const service = CONSULTANT_SERVICES.find((s) => s.path === path && s.published);
  if (!service) notFound();

  const env = getPublicEnv("http://localhost:3001");
  const breadcrumbs: readonly BreadcrumbItem[] = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    parentBreadcrumb,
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
              providerName: "Apex Royale Consultant",
              providerUrl: env.consultantUrl,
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
        boundaryTitle="Mandatory Non-Government Consultancy Boundary"
      />

      <CtaBanner
        eyebrow="Consultation Inquiry"
        title={`Discuss ${service.title}`}
        description="Submit your contact details and general goals securely without uploading passport copies."
        primaryCta={{ label: service.ctaLabel, href: service.ctaHref }}
        secondaryCta={{ label: "Explore All Services", href: "/services" }}
      />
    </>
  );
}

