import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_LEGAL_BOUNDARY } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "About Apex Royale Consultant | International Visa & Travel Consultancy",
    description:
      "Learn about our private documentation guidance, regulatory boundaries, and commitment to client transparency.",
    path: "/about",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
  });
}

export default function ConsultantAboutPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="Consultancy Division"
        title="About Apex Royale Consultant"
        description="An operating division of Apex Royale Group dedicated to clear, methodical work permit and visit visa preparation."
      />
      <section className="bg-[#FFFFFF] py-14 md:py-20">
        <Container className="max-w-4xl space-y-8">
          <div className="space-y-4 text-[1.02rem] leading-relaxed text-[#4A5468]">
            <h2 className="text-2xl font-semibold text-[#0B1426]">
              Preparation Discipline Over Speculative Promises
            </h2>
            <p>
              Navigating international work permit requirements or visitor travel submissions involves strict documentary sequencing, accurate form completion, and careful alignment between supporting records. Apex Royale Consultant focuses strictly on helping applicants organize those requirements clearly.
            </p>
            <p>
              Serving applicants connected with the USA, Pakistan, UAE, Azerbaijan, and European markets, our consultancy team prioritizes honest eligibility orientation and rigorous privacy protection.
            </p>
          </div>
          <TrustCallout
            title="Regulatory & Outcome Disclaimer"
            body={CONSULTANT_LEGAL_BOUNDARY}
          />
        </Container>
      </section>
      <CtaBanner
        eyebrow="Next Step"
        title="Request a Structured Consultation"
        description="Speak with our team about your intended work permit or visit visa documentation workflow."
        primaryCta={{ label: "Request Consultation", href: "/request-consultation" }}
      />
    </>
  );
}

