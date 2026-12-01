import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { getPublicEnv } from "@apex/config";
import { TRANSPORT_BOUNDARY_NOTICE, TRANSPORT_NAV } from "@apex/content";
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
  const env = getPublicEnv("http://localhost:3003");
  return buildPageMetadata({
    title: "Apex Royale Transport | Heavy-Load Logistics (Oman, Portugal & Spain)",
    description:
      "Commercial heavy-load logistics backed by three active heavy-load trucks in Oman and market engagement in Portugal and Spain.",
    path: "/",
    env,
    siteName: "Apex Royale Transport",
  });
}

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const env = getPublicEnv("http://localhost:3003");

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              buildDivisionOrganizationJsonLd(
                "transport",
                "Apex Royale Transport",
                "Heavy-load transportation and commercial logistics in Oman, Portugal, and Spain.",
                env
              )
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              buildWebSiteJsonLd("Apex Royale Transport", env.transportUrl)
            ),
          }}
        />
        <SiteShell
          division="transport"
          navItems={TRANSPORT_NAV}
          primaryCta={{ label: "Request Transport Quote", href: "/request-quote" }}
          env={env}
          footerSummary="Transportation and heavy-load logistics division operating three heavy-load trucks in Oman alongside commercial transport engagement in Portugal and Spain."
          footerMarkets={["Oman (3 Active Heavy-Load Trucks)", "Portugal", "Spain"]}
          footerLegalNote={TRANSPORT_BOUNDARY_NOTICE}
        >
          {children}
        </SiteShell>
      </body>
    </html>
  );
}

