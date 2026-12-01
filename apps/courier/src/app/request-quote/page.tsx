import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { COURIER_BOUNDARY_NOTICE, COURIER_FORM_FIELDS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Request a Shipping Quote | Apex Royale Courier",
    description:
      "Request a tailored courier shipping quotation across the USA and Canada.",
    path: "/request-quote",
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
  });
}

export default async function CourierRequestQuotePage({
  searchParams,
}: {
  searchParams: Promise<{ corridor?: string }>;
}) {
  const sp = await searchParams;
  const initialDefaults: Record<string, string> = {};
  if (sp.corridor) {
    initialDefaults.destination = sp.corridor;
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]}
        eyebrow="Quotation Intake"
        title="Request a Shipping Quote"
        description="Provide pickup, destination, approximate weight, and dimensions for a verified courier quotation."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <InquiryForm
              division="courier"
              fields={COURIER_FORM_FIELDS}
              submitLabel="Request Shipping Quote"
              formTitle="Courier Quotation Form"
              formDescription="Configurable two-step shipment specification and contact form."
              initialDefaults={initialDefaults}
              hiddenValues={{ requestType: "quote" }}
              privacyReminder="Security safeguard: Never submit credit card details, banking credentials, or identity document scans."
            />
          </div>
          <div className="lg:col-span-4">
            <TrustCallout title="Quotation Standards" body={COURIER_BOUNDARY_NOTICE} />
          </div>
        </Container>
      </section>
    </>
  );
}

