import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import type { PublicEnv } from "@apex/config";
import type { DivisionId, NavItem } from "@apex/content";
import { BrandMark } from "./BrandMark.tsx";
import { Container } from "./Container.tsx";

interface SiteFooterProps {
  readonly division: DivisionId;
  readonly navItems: readonly NavItem[];
  readonly env: PublicEnv;
  readonly summary: string;
  readonly markets: readonly string[];
  readonly legalNote?: string | undefined;
}

export function SiteFooter({
  division,
  navItems,
  env,
  summary,
  markets,
  legalNote,
}: SiteFooterProps) {
  const whatsappNumber = env.whatsapp[division];
  const quickLinks = navItems.slice(0, 6);

  return (
    <footer className="bg-[#0B1426] text-[#FAF8F3]">
      <div
        className="h-[3px] w-full"
        style={{ backgroundColor: "var(--division-accent-on-dark)" }}
        aria-hidden="true"
      />
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark division={division} inverted />
            <p className="mt-6 max-w-md text-[0.95rem] leading-[1.75] text-[#B8C0D0]">
              {summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {markets.map((market) => (
                <span
                  key={market}
                  className="inline-flex items-center rounded-[6px] border border-white/15 bg-[#12203A] px-3 py-1 text-xs font-medium text-[#FAF8F3]"
                >
                  {market}
                </span>
              ))}
            </div>
            {division !== "group" && (
              <div className="mt-7">
                <a
                  href={env.groupUrl}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] border border-[#C9A24B]/40 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[#C9A24B] uppercase transition-colors hover:bg-white/5"
                >
                  <span>Return to Apex Royale Group</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="md:col-span-3">
            <h2 className="font-[family-name:var(--font-sans)] text-[0.7rem] font-semibold tracking-[0.24em] text-[#C9A24B] uppercase">
              Division Index
            </h2>
            <ul className="mt-5 space-y-1">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[40px] items-center text-sm text-[#B8C0D0] transition-colors hover:text-[#FAF8F3]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-[family-name:var(--font-sans)] text-[0.7rem] font-semibold tracking-[0.24em] text-[#C9A24B] uppercase">
              Ecosystem Network
            </h2>
            <ul className="mt-5 divide-y divide-white/10 text-sm">
              {[
                { label: "Apex Royale Group", role: "Parent Holding", href: env.groupUrl },
                { label: "Apex Royale Consultant", role: "Mobility & Visas", href: env.consultantUrl },
                { label: "Apex Royale Courier", role: "USA & Canada", href: env.courierUrl },
                { label: "Apex Royale Transport", role: "Heavy-Load Freight", href: env.transportUrl },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="flex min-h-[44px] items-center justify-between py-2 text-[#B8C0D0] transition-colors hover:text-[#FAF8F3]"
                  >
                    <span className="font-medium text-[#FAF8F3]">{link.label}</span>
                    <span className="inline-flex items-center gap-1 text-xs text-[#B8C0D0]">
                      {link.role}
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A24B]" aria-hidden="true" />
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            {whatsappNumber && (
              <div className="mt-5">
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-[6px] border border-[#C9A24B]/50 px-4 py-2 text-sm font-medium text-[#FAF8F3] transition-colors hover:bg-white/10"
                >
                  <MessageSquare className="h-4 w-4 text-[#C9A24B]" aria-hidden="true" />
                  WhatsApp Desk
                </a>
              </div>
            )}
          </div>
        </div>

        {legalNote && (
          <div className="mt-12 rounded-[6px] border border-white/12 bg-[#12203A]/80 p-5 text-xs leading-relaxed text-[#B8C0D0]">
            {legalNote}
          </div>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/12 pt-7 text-xs text-[#B8C0D0] sm:flex-row sm:items-center">
          <p>
            Apex Royale Group Ecosystem. Corporate entity disclosures published only upon formal client verification.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy-policy" className="inline-flex min-h-[36px] items-center hover:text-[#FAF8F3]">
              Privacy Policy (Draft)
            </Link>
            <Link href="/terms" className="inline-flex min-h-[36px] items-center hover:text-[#FAF8F3]">
              Terms & Conditions (Draft)
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
