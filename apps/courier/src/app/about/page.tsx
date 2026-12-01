import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { COURIER_BOUNDARY_NOTICE } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "About Apex Royale Courier | International Courier Division",
    description:
      "Courier coordination across the United States and Canada with transparent quotation workflows.",
    path: "/about",
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
  });
}

export default function CourierAboutPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="Courier Division"
        title="About Apex Royale Courier"
        description="The dedicated international courier and delivery coordination arm of Apex Royale Group, serving operational markets in the United States and Canada."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="max-w-4xl space-y-8">
          <div className="space-y-4 text-[1.02rem] leading-relaxed text-[#4A5468]">
            <h2 className="text-2xl font-semibold text-[#0B1426]">
              Accurate Consignment Coordination Without Unverified Promises
            </h2>
            <p>
              International and cross-border shipping demands dependable intake verification—confirming exact weight, dimensions, pickup access, and shipment eligibility prior to dispatch.
            </p>
            <p>
              Apex Royale Courier structures pickup requests and custom shipping quotes across the USA and Canada through direct customer communication rather than opaque rate calculators or simulated tracking pages.
            </p>
          </div>
          <TrustCallout
            title="Operational Scope Disclosure"
            body={COURIER_BOUNDARY_NOTICE}
          />
        </Container>
      </section>
      <CtaBanner
        eyebrow="Dispatch Desk"
        title="Submit a Shipping Quote or Pickup Request"
        description="Provide your origin, destination, and parcel measurements for tailored confirmation."
        primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
        secondaryCta={{ label: "Pickup Request", href: "/pickup-request" }}
      />
    </>
  );
}

