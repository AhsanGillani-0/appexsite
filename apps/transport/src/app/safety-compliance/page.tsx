import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { getPublicEnv } from "@apex/config";
import { TRANSPORT_BOUNDARY_NOTICE } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Safety & Compliance | Apex Royale Transport",
    description:
      "Pre-dispatch verification, cargo-loading readiness checks, and transparent regulatory disclosures.",
    path: "/safety-compliance",
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
  });
}

export default function TransportSafetyPage() {
  const pillars = [
    {
      title: "Pre-Dispatch Load Assessment",
      text: "Every heavy-load inquiry undergoes manual verification of approximate cargo dimensions, weight distribution, and site loading gear before assignment acceptance.",
    },
    {
      title: "Site & Route Readiness",
      text: "Origin and delivery access conditions are reviewed ahead of dispatch to reduce unexpected roadside delays or unsuitable staging arrivals.",
    },
    {
      title: "Honest Certification Disclosure",
      text: "We do not publish third-party safety badges or ISO certification numbers online unless verified documentary records are formally provided for publication.",
    },
  ];

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Safety & Compliance" }]}
        eyebrow="Operational Discipline"
        title="Safety & Compliance Approach"
        description="How our dispatch process prioritizes pre-trip verification and honest compliance reporting."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="space-y-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {pillars.map((pillar) => (
              <article
                key={pillar.title}
                className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6"
              >
                <ShieldCheck className="h-5 w-5 text-[#1D4E89]" aria-hidden="true" />
                <h2 className="mt-3 text-xl font-semibold text-[#0B1426]">{pillar.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4A5468]">{pillar.text}</p>
              </article>
            ))}
          </div>
          <TrustCallout title="Compliance Verification" body={TRANSPORT_BOUNDARY_NOTICE} />
        </Container>
      </section>
      <CtaBanner
        eyebrow="Operational Inquiry"
        title="Discuss Project Compliance & Route Requirements"
        description="Share site access conditions and project documentation details with our transport desk."
        primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
        secondaryCta={{ label: "Contact", href: "/contact" }}
      />
    </>
  );
}

