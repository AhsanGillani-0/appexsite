import type { Metadata } from "next";
import { CourierServicePageTemplate, renderCourierServiceMetadata } from "@/lib/service-page";

export function generateMetadata(): Metadata {
  return renderCourierServiceMetadata("/services/canada");
}

export default function CanadaCourierPage() {
  return <CourierServicePageTemplate path="/services/canada" />;
}

