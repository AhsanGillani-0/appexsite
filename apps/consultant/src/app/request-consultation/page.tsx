import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_FORM_FIELDS, CONSULTANT_LEGAL_BOUNDARY } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Request Consultation | Apex Royale Consultant",
    description:
      "Submit a secure visa or work permit consultation request without uploading sensitive passport or ID files.",
    path: "/request-consultation",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
  });
}

export default async function RequestConsultationPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  const serviceParam = sp.service ?? "";
  const initialDefaults: Record<string, string> = {};
  if (serviceParam.toLowerCase().includes("work permit")) {
    initialDefaults.serviceInterest = "Work Permit Assistance";
  } else if (serviceParam) {
    initialDefaults.serviceInterest = serviceParam;
  }

  return (
    <>
      <PageHeader
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Request Consultation" },
        ]}
        eyebrow="Consultation Intake"
        title="Request a Consultation"
        description="Tell us which service pathway and destination you are exploring. Our specialists respond with structured preparation guidance."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <InquiryForm
              division="consultant"
              fields={CONSULTANT_FORM_FIELDS}
              submitLabel="Submit Consultation Request"
              formTitle="Consultation Inquiry Details"
              formDescription="Two-step intake form. Never enter passport numbers, national IDs, or payment details."
              initialDefaults={initialDefaults}
              privacyReminder="Data Privacy Boundary: Do not include passport scans, national ID numbers, or financial credentials in this inquiry form."
            />
          </div>
          <div className="space-y-6 lg:col-span-4">
            <TrustCallout
              title="Non-Guarantee Notice"
              body={CONSULTANT_LEGAL_BOUNDARY}
            />
          </div>
        </Container>
      </section>
    </>
  );
}

