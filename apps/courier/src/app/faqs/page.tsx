import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { COURIER_FAQS } from "@apex/content";
import { buildFaqJsonLd, buildPageMetadata, serializeJsonLd } from "@apex/seo";
import { Container, CtaBanner, FaqAccordion, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Courier FAQs | Apex Royale Courier",
    description:
      "Frequently asked questions covering USA & Canada courier services, quotes, and pickup handling.",
    path: "/faqs",
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
  });
}

export default function CourierFaqsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(buildFaqJsonLd(COURIER_FAQS)),
        }}
      />
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "FAQs" }]}
        eyebrow="Customer Support"
        title="Frequently Asked Questions"
        description="Clear answers on USA and Canada service coverage, custom quotes, and consignment verification."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="max-w-4xl">
          <FaqAccordion items={COURIER_FAQS} />
        </Container>
      </section>
      <CtaBanner
        eyebrow="Need Further Assistance?"
        title="Reach Our Courier Dispatch Desk"
        description="Request a tailored shipping quotation or schedule a pickup inquiry."
        primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
        secondaryCta={{ label: "Contact", href: "/contact" }}
      />
    </>
  );
}

