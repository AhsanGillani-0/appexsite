import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { TRANSPORT_BOUNDARY_NOTICE, TRANSPORT_FORM_FIELDS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Contact Apex Royale Transport | Dispatch & Partnerships",
    description:
      "Reach Apex Royale Transport regarding Oman heavy-load truck operations or Portugal and Spain logistics inquiries.",
    path: "/contact",
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
  });
}

export default function TransportContactPage() {
  const env = getPublicEnv("http://localhost:3003");

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Dispatch & Commercial Desk"
        title="Contact Apex Royale Transport"
        description="Direct operational and commercial partnership intake across Oman, Portugal, and Spain."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <InquiryForm
              division="transport"
              fields={TRANSPORT_FORM_FIELDS}
              submitLabel="Send Transport Inquiry"
              formTitle="Direct Transport & Partnership Form"
              formDescription="Submit cargo requirements or B2B logistics partnership inquiries."
              privacyReminder="Do not submit sensitive identity records or financial payment credentials online."
            />
          </div>
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6">
              <h2 className="text-xl font-semibold text-[#0B1426]">Parent Corporate Group</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5468]">
                Apex Royale Transport operates within Apex Royale Group. Verified physical yard locations and direct dispatch phone lines will be listed once confirmed.
              </p>
              <a
                href={env.groupUrl}
                className="mt-4 inline-block text-sm font-semibold text-[#1D4E89] hover:underline"
              >
                Visit Apex Royale Group →
              </a>
            </div>
            <TrustCallout title="Fleet Disclosure" body={TRANSPORT_BOUNDARY_NOTICE} />
          </div>
        </Container>
      </section>
    </>
  );
}

