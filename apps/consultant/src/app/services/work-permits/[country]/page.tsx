import type { Metadata } from "next";
import { CONSULTANT_SERVICES } from "@apex/content";
import {
  ConsultantServicePageTemplate,
  renderConsultantServiceMetadata,
} from "@/lib/service-page";

export function generateStaticParams() {
  return CONSULTANT_SERVICES.filter(
    (s) => s.published && s.path.startsWith("/services/work-permits/")
  ).map((s) => ({ country: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ country: string }>;
}): Promise<Metadata> {
  const { country } = await params;
  return renderConsultantServiceMetadata(`/services/work-permits/${country}`);
}

export default async function ConsultantWorkPermitCountryPage({
  params,
}: {
  params: Promise<{ country: string }>;
}) {
  const { country } = await params;
  return (
    <ConsultantServicePageTemplate
      path={`/services/work-permits/${country}`}
      parentBreadcrumb={{ label: "Work Permits", href: "/services/work-permits" }}
    />
  );
}

