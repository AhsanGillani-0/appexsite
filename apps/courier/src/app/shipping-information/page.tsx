import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { COURIER_BOUNDARY_NOTICE } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Shipping Information | Apex Royale Courier",
    description:
      "Packaging guidelines, weight/dimension verification, and client-approved policy verification procedures.",
    path: "/shipping-information",
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
  });
}

export default function ShippingInformationPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Shipping Information" }]}
        eyebrow="Preparation Standards"
        title="Shipping Information & Policy Verification"
        description="Guidelines for preparing accurate weight, dimension, and content descriptions prior to dispatch confirmation."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="max-w-4xl space-y-8">
          <TrustCallout
            title="Restricted Items & Carrier Policy Notice"
            body="Formal restricted-item schedules are published strictly from client-approved carrier rules. Please describe shipment contents in your quote or pickup request so specialists can confirm item eligibility before scheduling pickup."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6">
              <h2 className="text-xl font-semibold text-[#0B1426]">Weight & Dimensions</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5468]">
                Both actual gross weight and outer carton dimensions (Length x Width x Height) affect courier handling requirements. Providing approximate measurements upfront prevents quotation adjustments at pickup.
              </p>
            </div>
            <div className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6">
              <h2 className="text-xl font-semibold text-[#0B1426]">Quotation & Transit Timing</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5468]">
                {COURIER_BOUNDARY_NOTICE}
              </p>
            </div>
          </div>
        </Container>
      </section>
      <CtaBanner
        eyebrow="Confirm Item Eligibility"
        title="Submit Shipment Details for Specialist Confirmation"
        description="Describe your parcel dimensions and category to receive an honest quotation and eligibility check."
        primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
      />
    </>
  );
}

