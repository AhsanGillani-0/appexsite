import type { ReactNode } from "react";
import type { PublicEnv } from "@apex/config";
import type { DivisionId, NavItem } from "@apex/content";
import { ConsentAndAnalytics } from "./ConsentAndAnalytics.tsx";
import { SiteFooter } from "./SiteFooter.tsx";
import { SiteHeader } from "./SiteHeader.tsx";

interface SiteShellProps {
  readonly division: DivisionId;
  readonly navItems: readonly NavItem[];
  readonly primaryCta: { readonly label: string; readonly href: string };
  readonly env: PublicEnv;
  readonly footerSummary: string;
  readonly footerMarkets: readonly string[];
  readonly footerLegalNote?: string | undefined;
  readonly currentPath?: string | undefined;
  readonly children: ReactNode;
}

export function SiteShell({
  division,
  navItems,
  primaryCta,
  env,
  footerSummary,
  footerMarkets,
  footerLegalNote,
  currentPath,
  children,
}: SiteShellProps) {
  return (
    <div data-division={division} className="flex min-h-dvh flex-col bg-[#FAF8F3] text-[#1A2233]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[6px] focus:bg-[#0B1426] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#FAF8F3]"
      >
        Skip to main content
      </a>

      <SiteHeader
        division={division}
        navItems={navItems}
        primaryCta={primaryCta}
        env={env}
        currentPath={currentPath}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <SiteFooter
        division={division}
        navItems={navItems}
        env={env}
        summary={footerSummary}
        markets={footerMarkets}
        legalNote={footerLegalNote}
      />

      <ConsentAndAnalytics gaMeasurementId={env.gaMeasurementId} />
    </div>
  );
}

