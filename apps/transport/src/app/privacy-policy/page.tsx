import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { buildPageMetadata } from "@apex/seo";
import { LegalDraftView, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Privacy Policy (Draft) | Apex Royale Transport",
    description: "Draft privacy notice pending legal review.",
    path: "/privacy-policy",
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
    indexable: false,
  });
}

export default function TransportPrivacyPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy (Draft)" }]}
        eyebrow="Governance Draft"
        title="Privacy Policy (Draft)"
        description="Preliminary privacy notice pending formal legal review."
      />
      <LegalDraftView divisionName="Apex Royale Transport" documentType="privacy" />
    </>
  );
}

