import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { COURIER_HOW_IT_WORKS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { CtaBanner, PageHeader, ProcessTimeline } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "How It Works | Apex Royale Courier",
    description: "Three-stage workflow from shipment quote or pickup intake to dispatch.",
    path: "/how-it-works",
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
  });
}

export default function CourierHowItWorksPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "How It Works" }]}
        eyebrow="Operational Workflow"
        title="How Our Courier Process Works"
        description="Structured shipment verification ensures transparent pricing and reliable collection scheduling across the USA and Canada."
      />
      <ProcessTimeline
        eyebrow="Step-by-Step"
        title="From Intake Request to Verified Collection"
        steps={COURIER_HOW_IT_WORKS}
      />
      <CtaBanner
        eyebrow="Begin Shipment Intake"
        title="Submit a Quote or Pickup Request"
        description="Provide pickup and destination details to initiate review."
        primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
        secondaryCta={{ label: "Pickup Request", href: "/pickup-request" }}
      />
    </>
  );
}

