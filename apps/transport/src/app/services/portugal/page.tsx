import type { Metadata } from "next";
import { TransportServicePageTemplate, renderTransportServiceMetadata } from "@/lib/service-page";

export function generateMetadata(): Metadata {
  return renderTransportServiceMetadata("/services/portugal");
}

export default function PortugalTransportPage() {
  return <TransportServicePageTemplate path="/services/portugal" />;
}

