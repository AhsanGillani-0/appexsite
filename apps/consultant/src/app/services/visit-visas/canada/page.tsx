import type { Metadata } from "next";
import {
  ConsultantServicePageTemplate,
  renderConsultantServiceMetadata,
} from "@/lib/service-page";

const ROUTE_PATH = "/services/visit-visas/canada";

export function generateMetadata(): Metadata {
  return renderConsultantServiceMetadata(ROUTE_PATH);
}

export default function CanadaVisitVisaPage() {
  return (
    <ConsultantServicePageTemplate
      path={ROUTE_PATH}
      parentBreadcrumb={{ label: "Visit Visas", href: "/services" }}
    />
  );
}

