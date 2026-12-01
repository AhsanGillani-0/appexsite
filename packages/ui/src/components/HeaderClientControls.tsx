"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import type { NavItem } from "@apex/content";

interface HeaderClientControlsProps {
  readonly navItems: readonly NavItem[];
  readonly primaryCta: { readonly label: string; readonly href: string };
  readonly currentPath?: string | undefined;
}

export function DesktopNavMenu({
  navItems,
  currentPath,
}: {
  readonly navItems: readonly NavItem[];
  readonly currentPath?: string | undefined;
}) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
      {navItems.map((item) => {
        const isActive =
          currentPath === item.href ||
          (item.href !== "/" && Boolean(currentPath?.startsWith(item.href)));

        if (item.children && item.children.length > 0) {
          const isOpen = openDropdown === item.label;
          return (
            <div
              key={item.href}
              className="relative"
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <div className="inline-flex items-center">
                <Link
                  href={item.href}
                  className={`inline-flex min-h-[44px] items-center rounded-[6px] px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#0B1426] underline decoration-[var(--division-accent)] decoration-2 underline-offset-8"
                      : "text-[#1A2233] hover:text-[#0B1426]"
                  }`}
                >
                  {item.label}
                </Link>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-label={`Toggle ${item.label} submenu`}
                  onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                  className="inline-flex min-h-[44px] min-w-[36px] items-center justify-center rounded-[6px] text-[#4A5468] hover:bg-[#F2EFE6] hover:text-[#0B1426]"
                >
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
              {isOpen && (
                <div
                  role="menu"
                  className="absolute top-full left-0 z-40 mt-1 w-64 rounded-[8px] border border-[#E2DDD2] bg-[#FFFFFF] p-2 shadow-[var(--shadow-elevated)]"
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      role="menuitem"
                      onClick={() => setOpenDropdown(null)}
                      className="flex min-h-[44px] items-center rounded-[6px] px-3 py-2 text-sm font-medium text-[#1A2233] transition-colors hover:bg-[#FAF8F3] hover:text-[#0B1426]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        }

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`inline-flex min-h-[44px] items-center rounded-[6px] px-3 py-2 text-[0.9375rem] font-medium whitespace-nowrap transition-colors ${
              isActive
                ? "text-[#0B1426] underline decoration-[var(--division-accent)] decoration-2 underline-offset-8"
                : "text-[#1A2233] hover:bg-[#F2EFE6]/70 hover:text-[#0B1426]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

export function MobileNavDrawer({
  navItems,
  primaryCta,
  ecosystemLinks,
}: HeaderClientControlsProps & {
  readonly ecosystemLinks: ReadonlyArray<{
    readonly id: string;
    readonly label: string;
    readonly href: string;
    readonly active: boolean;
  }>;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-navigation-drawer"
        aria-label="Open navigation menu"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-[#E2DDD2] bg-[#FFFFFF] text-[#0B1426] transition-colors hover:bg-[#FAF8F3]"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </button>

      {open && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#0B1426] text-[#FAF8F3]"
        >
          <div className="flex items-center justify-between border-b border-white/15 px-5 py-4">
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold">
              Apex Royale Navigation
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] border border-white/20 text-[#FAF8F3]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-6">
            <div className="mb-6">
              <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-[#B8C0D0] uppercase">
                Group Ecosystem
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ecosystemLinks.map((site) => (
                  <a
                    key={site.id}
                    href={site.href}
                    className={`flex min-h-[44px] items-center rounded-[6px] border px-3 py-2 text-sm font-medium ${
                      site.active
                        ? "border-[#C9A24B] bg-white/10 text-[#FAF8F3]"
                        : "border-white/15 text-[#B8C0D0] hover:text-[#FAF8F3]"
                    }`}
                  >
                    {site.label}
                  </a>
                ))}
              </div>
            </div>

            <nav aria-label="Mobile primary navigation" className="space-y-1">
              {navItems.map((item) => (
                <div key={item.href} className="border-b border-white/10 py-1">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-[44px] items-center text-base font-medium text-[#FAF8F3]"
                  >
                    {item.label}
                  </Link>
                  {item.children && item.children.length > 0 && (
                    <div className="mb-2 ml-3 space-y-1 border-l border-white/20 pl-3">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className="flex min-h-[40px] items-center text-sm text-[#B8C0D0] hover:text-[#FAF8F3]"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-8">
              <Link
                href={primaryCta.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center rounded-[6px] bg-[#C9A24B] px-5 py-3 text-sm font-semibold text-[#0B1426]"
              >
                {primaryCta.label}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

