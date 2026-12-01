import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { COURIER_BOUNDARY_NOTICE, COURIER_FORM_FIELDS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Pickup Request | Apex Royale Courier",
    description:
      "Schedule a courier pickup request across USA and Canada operational corridors.",
    path: "/pickup-request",
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
  });
}

export default function CourierPickupRequestPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Pickup Request" }]}
        eyebrow="Collection Scheduling"
        title="Request Courier Pickup"
        description="Submit collection address context, parcel size, and preferred schedule for specialist confirmation."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <InquiryForm
              division="courier"
              fields={COURIER_FORM_FIELDS}
              submitLabel="Submit Pickup Request"
              formTitle="Pickup Coordination Form"
              formDescription="Two-step pickup specification form reviewed by dispatch specialists."
              hiddenValues={{ requestType: "pickup" }}
              privacyReminder="Do not enter sensitive identity numbers or payment card credentials."
            />
          </div>
          <div className="lg:col-span-4">
            <TrustCallout title="Collection Confirmation" body={COURIER_BOUNDARY_NOTICE} />
          </div>
        </Container>
      </section>
    </>
  );
}

