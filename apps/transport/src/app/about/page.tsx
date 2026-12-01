import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { TRANSPORT_BOUNDARY_NOTICE } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "About Apex Royale Transport | Heavy-Load & Commercial Logistics",
    description:
      "Heavy-load transportation division of Apex Royale Group supporting Oman operations and commercial inquiries in Portugal and Spain.",
    path: "/about",
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
  });
}

export default function TransportAboutPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="Transport Division"
        title="About Apex Royale Transport"
        description="Structured heavy-load cargo movement and commercial transport partnerships across Oman, Portugal, and Spain."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="max-w-4xl space-y-8">
          <div className="space-y-4 text-[1.02rem] leading-relaxed text-[#4A5468]">
            <h2 className="text-2xl font-semibold text-[#0B1426]">
              Grounded in Active Fleet Assets & Honest Engineering Clarity
            </h2>
            <p>
              Apex Royale Transport operates as the dedicated transportation and heavy-load logistics arm of Apex Royale Group. Rather than publishing speculative capacities or unconfirmed routes, every operational commitment begins with verified equipment availability and cargo feasibility review.
            </p>
            <p>
              Current client-confirmed active fleet capacity consists of three heavy-load trucks operating in Oman, complemented by dedicated regional service outreach in Portugal and Spain.
            </p>
          </div>
          <TrustCallout title="Verified Disclosure" body={TRANSPORT_BOUNDARY_NOTICE} />
        </Container>
      </section>
      <CtaBanner
        eyebrow="Commercial Logistics"
        title="Initiate a Transport or Partnership Inquiry"
        description="Provide pickup, destination, and cargo details for direct dispatch review."
        primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
      />
    </>
  );
}

