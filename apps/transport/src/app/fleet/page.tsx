import type { Metadata } from "next";
import { Truck } from "lucide-react";
import { getPublicEnv } from "@apex/config";
import { TRANSPORT_BOUNDARY_NOTICE } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Fleet Overview | Three Heavy-Load Trucks in Oman | Apex Royale Transport",
    description:
      "Verified overview of active fleet resources—three heavy-load trucks operating in Oman.",
    path: "/fleet",
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
  });
}

export default function TransportFleetPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Fleet" }]}
        eyebrow="Verified Active Assets"
        title="Fleet Overview"
        description="Strictly verified asset summary reflecting client-confirmed fleet operations without fabricated vehicle models or speculative capacity ratings."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="max-w-4xl space-y-8">
          <div className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-8 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-3 text-[#1D4E89]">
              <Truck className="h-6 w-6" aria-hidden="true" />
              <span className="text-xs font-semibold tracking-[0.2em] uppercase">
                Confirmed Active Fleet Unit
              </span>
            </div>
            <h2 className="mt-3 text-3xl font-semibold text-[#0B1426]">
              3 Heavy-Load Trucks Operating in Oman
            </h2>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-[#4A5468]">
              Per verified client disclosures, Apex Royale Transport maintains three heavy-load trucks actively operating in Oman. Exact payload limits, axle configurations, trailer attachments, and unit scheduling availability are confirmed by dispatch engineers upon review of your cargo brief.
            </p>
          </div>

          <TrustCallout
            title="Technical Specification Policy"
            body={TRANSPORT_BOUNDARY_NOTICE}
          />
        </Container>
      </section>
      <CtaBanner
        eyebrow="Verify Unit Suitability"
        title="Check Availability for Your Cargo Dimensions"
        description="Submit your pickup site, destination, and load profile for direct fleet matching."
        primaryCta={{ label: "Request a Transport Quote", href: "/request-quote" }}
      />
    </>
  );
}

