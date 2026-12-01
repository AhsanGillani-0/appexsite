import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PublicEnv } from "@apex/config";
import type { DivisionId, NavItem } from "@apex/content";
import { BrandMark } from "./BrandMark.tsx";
import { Container } from "./Container.tsx";
import { DesktopNavMenu, MobileNavDrawer } from "./HeaderClientControls.tsx";

interface SiteHeaderProps {
  readonly division: DivisionId;
  readonly navItems: readonly NavItem[];
  readonly primaryCta: { readonly label: string; readonly href: string };
  readonly env: PublicEnv;
  readonly currentPath?: string | undefined;
}

export function SiteHeader({
  division,
  navItems,
  primaryCta,
  env,
  currentPath,
}: SiteHeaderProps) {
  const ecosystemLinks = [
    { id: "group", label: "Group", href: env.groupUrl, active: division === "group" },
    { id: "consultant", label: "Consultant", href: env.consultantUrl, active: division === "consultant" },
    { id: "courier", label: "Courier", href: env.courierUrl, active: division === "courier" },
    { id: "transport", label: "Transport", href: env.transportUrl, active: division === "transport" },
  ] as const;

  const primaryBtnBg =
    division === "group" ? "bg-[#0B1426] hover:bg-[#12203A]" : "bg-[var(--division-accent)] hover:opacity-95";

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2DDD2] bg-[#FAF8F3]">
      {/* Architectural top division bar */}
      <div className="hidden border-b border-white/10 bg-[#0B1426] text-[#B8C0D0] md:block">
        <Container className="flex min-h-[38px] items-center justify-between text-[0.7rem]">
          <div className="flex items-center gap-3">
            <span className="font-semibold tracking-[0.22em] text-[#C9A24B] uppercase">
              Apex Royale Ecosystem
            </span>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <span className="tracking-wide text-[#B8C0D0]">
              {division === "group"
                ? "Corporate Holding Platform"
                : "Specialist Operating Division"}
            </span>
          </div>
          <nav aria-label="Apex Royale Group divisions" className="flex items-center gap-5">
            {ecosystemLinks.map((site) => (
              <a
                key={site.id}
                href={site.href}
                aria-current={site.active ? "true" : undefined}
                className={`inline-flex min-h-[36px] items-center gap-1.5 border-b-2 px-0.5 text-[0.72rem] tracking-[0.06em] uppercase transition-colors ${
                  site.active
                    ? "border-[#C9A24B] font-semibold text-[#FAF8F3]"
                    : "border-transparent text-[#B8C0D0] hover:text-[#FAF8F3]"
                }`}
              >
                {site.active && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#C9A24B]"
                    aria-hidden="true"
                  />
                )}
                {site.label}
              </a>
            ))}
          </nav>
        </Container>
      </div>

      {/* Main Navigation Bar */}
      <Container className="flex min-h-[76px] items-center justify-between gap-4 py-2">
        <Link
          href="/"
          aria-label="Go to homepage"
          className="inline-flex min-h-[44px] items-center rounded-[6px] pr-2"
        >
          <BrandMark division={division} />
        </Link>

        <DesktopNavMenu navItems={navItems} currentPath={currentPath} />

        <div className="flex items-center gap-3">
          <Link
            href={primaryCta.href}
            className={`group hidden min-h-[44px] items-center justify-center gap-2 rounded-[6px] px-5 py-2.5 text-[0.8125rem] font-semibold tracking-[0.04em] text-[#FFFFFF] whitespace-nowrap transition-all sm:inline-flex ${primaryBtnBg}`}
          >
            <span>{primaryCta.label}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 opacity-80 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
          <MobileNavDrawer
            navItems={navItems}
            primaryCta={primaryCta}
            currentPath={currentPath}
            ecosystemLinks={ecosystemLinks}
          />
        </div>
      </Container>
    </header>
  );
}
