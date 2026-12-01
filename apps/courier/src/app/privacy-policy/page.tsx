import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { buildPageMetadata } from "@apex/seo";
import { LegalDraftView, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Privacy Policy (Draft) | Apex Royale Courier",
    description: "Draft privacy notice pending legal review.",
    path: "/privacy-policy",
    env: getPublicEnv("http://localhost:3002"),
    siteName: "Apex Royale Courier",
    indexable: false,
  });
}

export default function CourierPrivacyPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy (Draft)" }]}
        eyebrow="Governance Draft"
        title="Privacy Policy (Draft)"
        description="Preliminary privacy standards pending formal legal counsel review."
      />
      <LegalDraftView divisionName="Apex Royale Courier" documentType="privacy" />
    </>
  );
}

