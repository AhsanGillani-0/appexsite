import type { Metadata } from "next";
import { TransportServicePageTemplate, renderTransportServiceMetadata } from "@/lib/service-page";

export function generateMetadata(): Metadata {
  return renderTransportServiceMetadata("/services/spain");
}

export default function SpainTransportPage() {
  return <TransportServicePageTemplate path="/services/spain" />;
}

