import { Resend } from "resend";
import { getServerEnv } from "@apex/config";
import type { DivisionId } from "@apex/content";

export interface DeliveryResult {
  readonly ok: boolean;
  readonly code: "SENT" | "EMAIL_NOT_CONFIGURED" | "DELIVERY_FAILED";
  readonly message: string;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatPayloadAsText(division: DivisionId, payload: Record<string, unknown>): string {
  const lines = [`Division: ${division.toUpperCase()}`, "---"];
  for (const [key, val] of Object.entries(payload)) {
    if (val === undefined || val === null || val === "") continue;
    lines.push(`${key}: ${String(val)}`);
  }
  return lines.join("\n");
}

function formatPayloadAsHtml(division: DivisionId, payload: Record<string, unknown>): string {
  const rows = Object.entries(payload)
    .filter(([, val]) => val !== undefined && val !== null && val !== "")
    .map(
      ([key, val]) =>
        `<tr><td style="padding:6px 10px;border:1px solid #e2ddd2;font-weight:600;">${escapeHtml(
          key
        )}</td><td style="padding:6px 10px;border:1px solid #e2ddd2;">${escapeHtml(
          String(val)
        )}</td></tr>`
    )
    .join("");

  return `<div style="font-family:sans-serif;color:#1A2233;">
    <h2>Apex Royale ${escapeHtml(division)} — New Website Inquiry</h2>
    <table style="border-collapse:collapse;width:100%;max-width:640px;">${rows}</table>
  </div>`;
}

export async function deliverInquiryEmail(
  division: DivisionId,
  payload: Record<string, unknown>
): Promise<DeliveryResult> {
  const env = getServerEnv();
  const recipient = env.recipients[division];

  if (env.emailProvider === "none") {
    return {
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      message:
        "Email delivery is not yet configured for this environment. Please set EMAIL_PROVIDER, provider credentials, EMAIL_FROM, and division recipient environment variables before accepting live inquiries.",
    };
  }

  if (env.emailProvider === "resend") {
    if (!env.resendApiKey || !env.emailFrom || !recipient) {
      return {
        ok: false,
        code: "EMAIL_NOT_CONFIGURED",
        message:
          "Resend email configuration is incomplete (RESEND_API_KEY, EMAIL_FROM, or recipient address missing).",
      };
    }

    try {
      const resend = new Resend(env.resendApiKey);
      const replyTo = typeof payload.email === "string" ? payload.email : undefined;
      const result = await resend.emails.send({
        from: env.emailFrom,
        to: [recipient],
        ...(replyTo ? { replyTo } : {}),
        subject: `[Apex Royale ${division.toUpperCase()}] New Website Inquiry`,
        text: formatPayloadAsText(division, payload),
        html: formatPayloadAsHtml(division, payload),
      });

      if (result.error) {
        return {
          ok: false,
          code: "DELIVERY_FAILED",
          message: "Unable to dispatch inquiry email via configured provider.",
        };
      }

      return {
        ok: true,
        code: "SENT",
        message: "Thank you. Your inquiry has been transmitted to our specialist team.",
      };
    } catch {
      return {
        ok: false,
        code: "DELIVERY_FAILED",
        message: "Email delivery service encountered a network or provider error.",
      };
    }
  }

  // SMTP adapter placeholder check — requires SMTP host/user/pass + recipient
  if (!env.smtp.host || !env.emailFrom || !recipient) {
    return {
      ok: false,
      code: "EMAIL_NOT_CONFIGURED",
      message:
        "SMTP email delivery configuration is incomplete (SMTP_HOST, EMAIL_FROM, or recipient address missing).",
    };
  }

  return {
    ok: false,
    code: "EMAIL_NOT_CONFIGURED",
    message:
      "SMTP transport requires configuring Resend or wiring an approved SMTP mail relay in production.",
  };
}

