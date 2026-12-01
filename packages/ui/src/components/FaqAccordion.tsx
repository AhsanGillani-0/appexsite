"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqEntry } from "@apex/content";

export function FaqAccordion({ items }: { readonly items: readonly FaqEntry[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="divide-y divide-[#E2DDD2] rounded-[8px] border border-[#E2DDD2] bg-[#FFFFFF] shadow-[var(--shadow-card)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `faq-panel-${item.id}`;
        const buttonId = `faq-button-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left transition-colors hover:bg-[#FAF8F3]"
              >
                <span className="flex flex-col">
                  <span
                    className="text-[0.7rem] font-semibold tracking-[0.18em] uppercase"
                    style={{ color: "var(--division-accent)" }}
                  >
                    {item.category}
                  </span>
                  <span className="mt-1 font-[family-name:var(--font-display)] text-lg font-medium text-[#0B1426]">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#4A5468] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="px-6 pb-5 pt-1 text-[0.98rem] leading-relaxed text-[#4A5468]"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}

