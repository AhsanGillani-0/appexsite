import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { buildPageMetadata } from "@apex/seo";
import { LegalDraftView, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Privacy Policy (Draft) | Apex Royale Consultant",
    description: "Draft privacy policy pending legal review.",
    path: "/privacy-policy",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
    indexable: false,
  });
}

export default function ConsultantPrivacyPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy (Draft)" }]}
        eyebrow="Governance Draft"
        title="Privacy Policy (Draft)"
        description="Preliminary data protection policy pending formal legal review."
      />
      <LegalDraftView divisionName="Apex Royale Consultant" documentType="privacy" />
    </>
  );
}

