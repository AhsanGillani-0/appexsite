import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import { getPublicEnv } from "@apex/config";
import { GROUP_NAV } from "@apex/content";
import {
  buildGroupOrganizationJsonLd,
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
  const env = getPublicEnv("http://localhost:3000");
  return buildPageMetadata({
    title: "Apex Royale Group | International Consultancy, Courier & Heavy-Load Logistics",
    description:
      "Parent corporate platform uniting Apex Royale Consultant, Apex Royale Courier, and Apex Royale Transport.",
    path: "/",
    env,
    siteName: "Apex Royale Group",
  });
}

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  const env = getPublicEnv("http://localhost:3000");

  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(buildGroupOrganizationJsonLd(env)),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(buildWebSiteJsonLd("Apex Royale Group", env.groupUrl)),
          }}
        />
        <SiteShell
          division="group"
          navItems={GROUP_NAV}
          primaryCta={{ label: "Partner With Us", href: "/contact" }}
          env={env}
          footerSummary="Apex Royale Group is the parent corporate platform uniting specialist divisions across visa consultancy, international courier coordination, and heavy-load logistics."
          footerMarkets={["USA", "Canada", "Oman", "Portugal", "Spain", "UAE", "Pakistan", "Azerbaijan", "EU Markets"]}
        >
          {children}
        </SiteShell>
      </body>
    </html>
  );
}

