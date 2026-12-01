import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { COURIER_BOUNDARY_NOTICE, COURIER_FORM_FIELDS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Contact Apex Royale Courier | Customer Handling Desk",
    description:
      "Contact Apex Royale Courier regarding USA and Canada deliveries, quotations, or commercial coordination.",
    path: "/contact",
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
  });
}

export default function CourierContactPage() {
  const env = getPublicEnv("http://localhost:3002");

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Customer Support"
        title="Contact Apex Royale Courier"
        description="Direct customer inquiry handling for shipments across the United States and Canada."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <InquiryForm
              division="courier"
              fields={COURIER_FORM_FIELDS}
              submitLabel="Send Courier Inquiry"
              formTitle="General Courier Inquiry"
              formDescription="Provide shipment details or customer questions below."
              hiddenValues={{ requestType: "general" }}
              privacyReminder="Security safeguard: Never submit financial card data or government ID scans."
            />
          </div>
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6">
              <h2 className="text-xl font-semibold text-[#0B1426]">Parent Corporate Group</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5468]">
                Apex Royale Courier is an operating division of Apex Royale Group. Verified physical drop-off locations and phone lines will appear upon confirmation.
              </p>
              <a
                href={env.groupUrl}
                className="mt-4 inline-block text-sm font-semibold text-[#9E2B25] hover:underline"
              >
                Visit Apex Royale Group →
              </a>
            </div>
            <TrustCallout title="Quotation Policy" body={COURIER_BOUNDARY_NOTICE} />
          </div>
        </Container>
      </section>
    </>
  );
}

