import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_LEGAL_BOUNDARY, CONSULTANT_PROCESS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { Container, CtaBanner, PageHeader, ProcessTimeline, TrustCallout } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Our Process | Apex Royale Consultant",
    description:
      "How Apex Royale Consultant guides documentation preparation from initial inquiry to submission readiness.",
    path: "/process",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
  });
}

export default function ConsultantProcessPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Process" }]}
        eyebrow="Structured Advisory"
        title="Our Consultation Process"
        description="A transparent, four-stage workflow designed to organize supporting documentation accurately without risking sensitive personal uploads."
      />
      <ProcessTimeline
        eyebrow="Workflow Stages"
        title="From Initial Inquiry to Filing Readiness"
        steps={CONSULTANT_PROCESS}
      />
      <section className="bg-[#FFFFFF] py-12">
        <Container>
          <TrustCallout title="Government Decision Boundary" body={CONSULTANT_LEGAL_BOUNDARY} />
        </Container>
      </section>
      <CtaBanner
        eyebrow="Begin Stage 01"
        title="Submit Your Consultation Inquiry"
        description="Select your service area and destination country to initiate a structured orientation."
        primaryCta={{ label: "Request Consultation", href: "/request-consultation" }}
      />
    </>
  );
}

