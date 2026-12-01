import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { GROUP_APPROACH_STEPS, GROUP_CAPABILITIES } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { CapabilityGrid, CtaBanner, PageHeader, ProcessTimeline } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Corporate Capabilities | Apex Royale Group",
    description:
      "Multi-division governance, direct specialist intake, and factual operational rigor across Apex Royale Group.",
    path: "/capabilities",
    env: getPublicEnv("http://localhost:3000"),
    siteName: "Apex Royale Group",
  });
}

export default function GroupCapabilitiesPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Capabilities" }]}
        eyebrow="Group Standards"
        title="Corporate Capabilities & Operating Model"
        description="How Apex Royale Group delivers structured cross-border consultation, courier intake, and heavy-load logistics coordination."
      />
      <CapabilityGrid
        eyebrow="Core Strengths"
        title="Institutional Pillars Across Every Division"
        items={GROUP_CAPABILITIES}
        tone="white"
      />
      <ProcessTimeline
        eyebrow="Engagement Flow"
        title="Three-Stage Coordination Standard"
        steps={GROUP_APPROACH_STEPS}
      />
      <CtaBanner
        eyebrow="Start a Conversation"
        title="Discuss Commercial Requirements with Our Team"
        description="Share your partnership scope or direct service needs via our corporate inquiry funnel."
        primaryCta={{ label: "Corporate Inquiry", href: "/contact" }}
      />
    </>
  );
}

