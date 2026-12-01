import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { buildPageMetadata } from "@apex/seo";
import { LegalDraftView, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Terms & Conditions (Draft) | Apex Royale Group",
    description: "Draft terms of website use pending legal review.",
    path: "/terms",
    env: getPublicEnv("http://localhost:3000"),
    siteName: "Apex Royale Group",
    indexable: false,
  });
}

export default function GroupTermsPage() {
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions (Draft)" }]}
        eyebrow="Governance Draft"
        title="Terms & Conditions (Draft)"
        description="Preliminary corporate website terms pending formal legal counsel review."
      />
      <LegalDraftView divisionName="Apex Royale Group" documentType="terms" />
    </>
  );
}

