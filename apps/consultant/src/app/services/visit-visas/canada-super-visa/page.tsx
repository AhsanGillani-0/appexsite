import type { Metadata } from "next";
import {
  ConsultantServicePageTemplate,
  renderConsultantServiceMetadata,
} from "@/lib/service-page";

const ROUTE_PATH = "/services/visit-visas/canada-super-visa";

export function generateMetadata(): Metadata {
  return renderConsultantServiceMetadata(ROUTE_PATH);
}

export default function CanadaSuperVisaPage() {
  return (
    <ConsultantServicePageTemplate
      path={ROUTE_PATH}
      parentBreadcrumb={{ label: "Visit Visas", href: "/services" }}
    />
  );
}

