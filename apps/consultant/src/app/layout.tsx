import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { getPublicEnv } from "@apex/config";
import { CONSULTANT_LEGAL_BOUNDARY, CONSULTANT_NAV } from "@apex/content";
import {
  buildDivisionOrganizationJsonLd,
  buildPageMetadata,
  buildWebSiteJsonLd,
  serializeJsonLd,
} from "@apex/seo";
import { SiteShell } from "@apex/ui";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export function generateMetadata(): Metadata {
  const env = getPublicEnv("http://localhost:3001");
  return buildPageMetadata({
    title: "Apex Royale Consultant | Visa Consultancy & Work Permit Assistance",
    description:
      "Structured documentation preparation and travel consultancy across USA, Pakistan, UAE, Azerbaijan, and European markets.",
    path: "/",
    env,
    siteName: "Apex Royale Consultant",
  });
}

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const env = getPublicEnv("http://localhost:3001");

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              buildDivisionOrganizationJsonLd(
                "consultant",
                "Apex Royale Consultant",
                "International visa consultancy, work permit preparation, and travel documentation support.",
                env
              )
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              buildWebSiteJsonLd("Apex Royale Consultant", env.consultantUrl)
            ),
          }}
        />
        <SiteShell
          division="consultant"
          navItems={CONSULTANT_NAV}
          primaryCta={{ label: "Request Consultation", href: "/request-consultation" }}
          env={env}
          footerSummary="Dedicated international visa consultancy, European work permit guidance, and North American visit visa file preparation."
          footerMarkets={["USA", "Pakistan", "UAE", "Azerbaijan", "Greece", "Poland", "Portugal", "Spain", "Finland", "Denmark"]}
          footerLegalNote={CONSULTANT_LEGAL_BOUNDARY}
        >
          {children}
        </SiteShell>
      </body>
    </html>
  );
}

