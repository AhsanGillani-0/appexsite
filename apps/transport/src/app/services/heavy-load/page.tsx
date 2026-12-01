import type { Metadata } from "next";
import { TransportServicePageTemplate, renderTransportServiceMetadata } from "@/lib/service-page";

export function generateMetadata(): Metadata {
  return renderTransportServiceMetadata("/services/heavy-load");
}

export default function HeavyLoadPage() {
  return <TransportServicePageTemplate path="/services/heavy-load" />;
}

