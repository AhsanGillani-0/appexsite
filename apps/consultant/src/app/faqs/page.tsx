import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_FAQS, CONSULTANT_LEGAL_BOUNDARY } from "@apex/content";
import { buildFaqJsonLd, buildPageMetadata, serializeJsonLd } from "@apex/seo";
import { Container, CtaBanner, FaqAccordion, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Frequently Asked Questions | Apex Royale Consultant",
    description:
      "Clear answers on visa consultation scope, data protection, markets served, and non-guarantee policy.",
    path: "/faqs",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
  });
}

export default function ConsultantFaqsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(CONSULTANT_FAQS)),
        }}
      />
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
        eyebrow="Client Clarity"
        title="Frequently Asked Questions"
        description="Direct answers explaining how our consultancy services operate and what boundaries apply."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="max-w-4xl space-y-10">
          <FaqAccordion items={CONSULTANT_FAQS} />
          <TrustCallout title="Legal Clarification" body={CONSULTANT_LEGAL_BOUNDARY} />
        </Container>
      </section>
      <CtaBanner
        eyebrow="Still Have Questions?"
        title="Speak Directly with an Advisor"
        description="Reach out via our consultation or general contact desk without attaching identity records."
        primaryCta={{ label: "Request Consultation", href: "/request-consultation" }}
        secondaryCta={{ label: "Contact Us", href: "/contact" }}
      />
    </>
  );
}

