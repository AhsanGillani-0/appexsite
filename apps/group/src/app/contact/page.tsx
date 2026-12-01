import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { GROUP_CONTACT_FIELDS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, InquiryForm, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Contact & Corporate Partnerships | Apex Royale Group",
    description:
      "Submit institutional partnership inquiries or connect with Apex Royale Group's multi-division leadership desk.",
    path: "/contact",
    env: getPublicEnv("http://localhost:3000"),
    siteName: "Apex Royale Group",
  });
}

export default function GroupContactPage() {
  const env = getPublicEnv("http://localhost:3000");

  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Corporate Inquiry Desk"
        title="Partner with Apex Royale Group"
        description="Submit a corporate partnership, commercial collaboration, or multi-division inquiry directly to our group coordination team."
      />

      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <InquiryForm
              division="group"
              fields={GROUP_CONTACT_FIELDS}
              submitLabel="Submit Corporate Inquiry"
              formTitle="Corporate Partnership Inquiry"
              formDescription="Two-step structured inquiry validated server-side with spam protection."
              privacyReminder="Do not transmit passport scans, national ID numbers, or financial payment credentials via this web form."
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-[8px] border border-[#E2DDD2] bg-[#FAF8F3] p-6">
              <h2 className="text-xl font-semibold text-[#0B1426]">
                Division-Specific Requests
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5468]">
                For faster specialist routing, submit service inquiries directly on the relevant operating division website:
              </p>
              <ul className="mt-4 space-y-2.5 text-sm font-semibold">
                <li>
                  <a href={env.consultantUrl} className="text-[#0F5C4D] hover:underline">
                    Apex Royale Consultant →
                  </a>
                </li>
                <li>
                  <a href={env.courierUrl} className="text-[#9E2B25] hover:underline">
                    Apex Royale Courier →
                  </a>
                </li>
                <li>
                  <a href={env.transportUrl} className="text-[#1D4E89] hover:underline">
                    Apex Royale Transport →
                  </a>
                </li>
              </ul>
            </div>

            <TrustCallout
              title="Direct Office & Phone Details"
              body="Published telephone lines and verified street addresses will be added here once confirmed by client records."
            />
          </div>
        </Container>
      </section>
    </>
  );
}

