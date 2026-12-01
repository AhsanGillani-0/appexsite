import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getPublicEnv } from "@apex/config";
import { TRANSPORT_BOUNDARY_NOTICE, TRANSPORT_SERVICES } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Transportation Services | Apex Royale Transport",
    description:
      "Heavy-load haulage, Oman truck operations, and commercial logistics inquiries in Portugal and Spain.",
    path: "/services",
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
  });
}

export default function TransportServicesPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Logistics Catalogue"
        title="Transportation Services"
        description="Dedicated heavy-load freight coordination and regional transport engagement across Oman, Portugal, and Spain."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="space-y-10">
          <TrustCallout title="Scope & Asset Policy" body={TRANSPORT_BOUNDARY_NOTICE} />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {TRANSPORT_SERVICES.map((svc) => (
              <article
                key={svc.slug}
                className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-7 shadow-[var(--shadow-card)]"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-[#1D4E89] uppercase">
                  {svc.eyebrow}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-[#0B1426]">{svc.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5468]">{svc.summary}</p>
                <Link
                  href={svc.path}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1D4E89] hover:underline"
                >
                  Review Scope <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

