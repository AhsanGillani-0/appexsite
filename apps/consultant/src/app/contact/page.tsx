import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_FORM_FIELDS, CONSULTANT_LEGAL_BOUNDARY } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Contact Apex Royale Consultant | Markets & Advisory Desk",
    description:
      "Connect with Apex Royale Consultant serving clients across the USA, Pakistan, UAE, Azerbaijan, and European markets.",
    path: "/contact",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
  });
}

export default function ConsultantContactPage() {
  const env = getPublicEnv("http://localhost:3001");

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Client Desk"
        title="Contact Apex Royale Consultant"
        description="Serving inquiries across the USA, Pakistan, UAE, Azerbaijan, and European markets."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <InquiryForm
              division="consultant"
              fields={CONSULTANT_FORM_FIELDS}
              submitLabel="Send Consultancy Inquiry"
              formTitle="Direct Advisory Message"
              formDescription="Submit your contact details and target pathway safely."
              privacyReminder="Security safeguard: Never submit passport numbers, national IDs, or financial card numbers online."
            />
          </div>
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6">
              <h2 className="text-xl font-semibold text-[#0B1426]">Parent Corporate Group</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5468]">
                Apex Royale Consultant operates as a dedicated division of Apex Royale Group. Verified physical branch locations will be published once confirmed.
              </p>
              <a
                href={env.groupUrl}
                className="mt-4 inline-block text-sm font-semibold text-[#0F5C4D] hover:underline"
              >
                Visit Apex Royale Group →
              </a>
            </div>
            <TrustCallout title="Advisory Scope" body={CONSULTANT_LEGAL_BOUNDARY} />
          </div>
        </Container>
      </section>
    </>
  );
}

