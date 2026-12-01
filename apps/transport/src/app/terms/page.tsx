import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { buildPageMetadata } from "@apex/seo";
import { LegalDraftView, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Terms & Conditions (Draft) | Apex Royale Transport",
    description: "Draft transport terms pending legal review.",
    path: "/terms",
    env: getPublicEnv("http://localhost:3003"),
    siteName: "Apex Royale Transport",
    indexable: false,
  });
}

export default function TransportTermsPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions (Draft)" }]}
        eyebrow="Governance Draft"
        title="Terms & Conditions (Draft)"
        description="Preliminary transport service terms pending formal legal review."
      />
      <LegalDraftView divisionName="Apex Royale Transport" documentType="terms" />
    </>
  );
}

