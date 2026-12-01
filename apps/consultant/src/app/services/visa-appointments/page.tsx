import type { Metadata } from "next";
import {
  ConsultantServicePageTemplate,
  renderConsultantServiceMetadata,
} from "@/lib/service-page";

const ROUTE_PATH = "/services/visa-appointments";

export function generateMetadata(): Metadata {
  return renderConsultantServiceMetadata(ROUTE_PATH);
}

export default function VisaAppointmentsPage() {
  return (
    <ConsultantServicePageTemplate
      path={ROUTE_PATH}
      parentBreadcrumb={{ label: "Appointments", href: "/services" }}
    />
  );
}

