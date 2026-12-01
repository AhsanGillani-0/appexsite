import type { Metadata } from "next";
import { getPublicEnv } from "@apex/config";
import { GROUP_DIVISIONS } from "@apex/content";
import { buildPageMetadata } from "@apex/seo";
import { CtaBanner, DivisionShowcase, PageHeader } from "@apex/ui";

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Our Divisions | Apex Royale Group",
    description:
      "Access Apex Royale Consultant, Apex Royale Courier, and Apex Royale Transport from one corporate hub.",
    path: "/divisions",
    env: getPublicEnv("http://localhost:3000"),
    siteName: "Apex Royale Group",
  });
}

export default function GroupDivisionsPage() {
  const env = getPublicEnv("http://localhost:3000");
  return (
    <>
      <PageHeader
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Our Divisions" }]}
        eyebrow="Group Architecture"
        title="Three Specialist Business Divisions"
        description="Each Apex Royale division maintains its own independent platform, dedicated intake desk, and sector-specific compliance standards."
      />
      <DivisionShowcase
        divisions={GROUP_DIVISIONS}
        urls={{
          consultant: env.consultantUrl,
          courier: env.courierUrl,
          transport: env.transportUrl,
        }}
      />
      <CtaBanner
        eyebrow="Institutional & Cross-Division Partnerships"
        title="Coordinate Across Multiple Divisions"
        description="If your commercial requirement spans advisory, courier, or heavy-load transport coordination, initiate a group inquiry directly."
        primaryCta={{ label: "Contact Group Desk", href: "/contact" }}
      />
    </>
  );
}

