import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { buildPageMetadata } from "@apex/seo";
import { LegalDraftView, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Terms & Conditions (Draft) | Apex Royale Consultant",
    description: "Draft consultancy terms pending legal review.",
    path: "/terms",
    env: getPublicEnv("http://localhost:3001"),
    siteName: "Apex Royale Consultant",
    indexable: false,
  });
}

export default function ConsultantTermsPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions (Draft)" }]}
        eyebrow="Governance Draft"
        title="Terms & Conditions (Draft)"
        description="Preliminary consultancy terms pending formal legal review."
      />
      <LegalDraftView divisionName="Apex Royale Consultant" documentType="terms" />
    </>
  );
}

