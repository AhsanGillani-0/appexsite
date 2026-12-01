import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { TRANSPORT_BOUNDARY_NOTICE, TRANSPORT_FORM_FIELDS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Request a Transport Quote | Apex Royale Transport",
    description:
      "Submit cargo details, pickup/destination, and scheduling needs for heavy-load haulage or partnership quotes.",
    path: "/request-quote",
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
  });
}

export default async function TransportRequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ market?: string; type?: string }>;
}) {
  const sp = await searchParams;
  const initialDefaults: Record<string, string> = {};
  if (sp.market) {
    initialDefaults.pickupLocation = sp.market;
  }
  if (sp.type === "Heavy-Load") {
    initialDefaults.cargoType = "Heavy-Load Industrial Equipment";
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]}
        eyebrow="Transport & Partnership Intake"
        title="Request a Transport Quote"
        description="Provide pickup location, destination, cargo type, approximate dimensions, and schedule requirements."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <InquiryForm
              division="transport"
              fields={TRANSPORT_FORM_FIELDS}
              submitLabel="Submit Transport Quote Request"
              formTitle="Cargo & Logistics Quotation Form"
              formDescription="Two-step structured freight intake verified against active capacity."
              initialDefaults={initialDefaults}
              privacyReminder="Security safeguard: Do not include payment card data or sensitive personal identity files."
            />
          </div>
          <div className="lg:col-span-4">
            <TrustCallout title="Fleet & Capacity Notice" body={TRANSPORT_BOUNDARY_NOTICE} />
          </div>
        </Container>
      </section>
    </>
  );
}

