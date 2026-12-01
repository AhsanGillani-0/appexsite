import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { getPublicEnv } from "@apex/config";
import { COURIER_BOUNDARY_NOTICE, COURIER_NAV } from "@apex/content";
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
  const env = getPublicEnv("http://localhost:3002");
  return buildPageMetadata({
    title: "Apex Royale Courier | International Courier Services (USA & Canada)",
    description:
      "Courier pickup requests, tailored shipping quotes, and customer coordination across the United States and Canada.",
    path: "/",
    env,
    siteName: "Apex Royale Courier",
  });
}

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const env = getPublicEnv("http://localhost:3002");

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(
              buildDivisionOrganizationJsonLd(
                "courier",
                "Apex Royale Courier",
                "International courier and delivery coordination across the USA and Canada.",
                env
              )
            ),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(buildWebSiteJsonLd("Apex Royale Courier", env.courierUrl)),
          }}
        />
        <SiteShell
          division="courier"
          navItems={COURIER_NAV}
          primaryCta={{ label: "Request a Quote", href: "/request-quote" }}
          env={env}
          footerSummary="International courier intake and dispatch coordination serving operational corridors in the United States and Canada."
          footerMarkets={["United States (USA)", "Canada"]}
          footerLegalNote={COURIER_BOUNDARY_NOTICE}
        >
          {children}
        </SiteShell>
      </body>
    </html>
  );
}

