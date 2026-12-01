"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";

const CONSENT_KEY = "apex-royale-analytics-consent";

export function ConsentAndAnalytics({
  gaMeasurementId,
}: {
  readonly gaMeasurementId?: string | undefined;
}) {
  const [consent, setConsent] = useState<"pending" | "accepted" | "declined" | "hidden">(
    "hidden"
  );

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (saved === "accepted" || saved === "declined") {
        setConsent(saved);
      } else {
        setConsent("pending");
      }
    } catch {
      setConsent("pending");
    }
  }, []);

  function updateConsent(choice: "accepted" | "declined") {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Storage blocked; keep session state
    }
    setConsent(choice);
  }

  return (
    <>
      {gaMeasurementId && consent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
            strategy="afterInteractive"
          />
          <Script id="apex-ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${gaMeasurementId}', { anonymize_ip: true });`}
          </Script>
        </>
      )}

      {consent === "pending" && (
        <div
          role="region"
          aria-label="Privacy and analytics preferences"
          className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-[780px] rounded-[8px] border border-white/15 bg-[#0B1426] p-4 text-[#FAF8F3] shadow-[var(--shadow-elevated)] sm:p-5"
        >
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-[#B8C0D0] sm:text-sm">
              We use essential site storage and optional privacy-aware analytics (zero personal form data transmitted). See our{" "}
              <Link href="/privacy-policy" className="text-[#C9A24B] underline">
                Privacy Policy (Draft)
              </Link>
              .
            </p>
            <div className="flex shrink-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => updateConsent("declined")}
                className="min-h-[40px] rounded-[6px] border border-white/25 px-3.5 py-2 text-xs font-semibold text-[#FAF8F3] hover:bg-white/10"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => updateConsent("accepted")}
                className="min-h-[40px] rounded-[6px] bg-[#C9A24B] px-4 py-2 text-xs font-semibold text-[#0B1426] hover:opacity-95"
              >
                Accept Analytics
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

