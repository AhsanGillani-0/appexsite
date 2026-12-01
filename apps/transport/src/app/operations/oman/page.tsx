import type { Metadata } from "next";
import { TransportServicePageTemplate, renderTransportServiceMetadata } from "@/lib/service-page";

export function generateMetadata(): Metadata {
  return renderTransportServiceMetadata("/operations/oman");
}

export default function OmanOperationsPage() {
  return <TransportServicePageTemplate path="/operations/oman" />;
}

