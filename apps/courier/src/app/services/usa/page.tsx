import type { Metadata } from "next";
import { CourierServicePageTemplate, renderCourierServiceMetadata } from "@/lib/service-page";

export function generateMetadata(): Metadata {
  return renderCourierServiceMetadata("/services/usa");
}

export default function UsaCourierPage() {
  return <CourierServicePageTemplate path="/services/usa" />;
}

