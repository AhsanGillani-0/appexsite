import type { DivisionId } from "@apex/content";
import { deliverInquiryEmail } from "./mailer.ts";
import {
  HoneypotFieldName,
  checkRateLimit,
  getSchemaForDivision,
} from "./validation.ts";

export async function handleInquiryRequest(
  request: Request,
  division: DivisionId
): Promise<Response> {
  const clientIp =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local-client";
  const rate = checkRateLimit(`${division}:${clientIp}`);

  if (!rate.allowed) {
    return Response.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: `Too many requests. Please retry in ${rate.retryAfterSeconds} seconds.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, code: "INVALID_JSON", message: "Malformed request payload." },
      { status: 400 }
    );
  }

  if (body && typeof body === "object" && HoneypotFieldName in body) {
    const trap = (body as Record<string, unknown>)[HoneypotFieldName];
    if (typeof trap === "string" && trap.trim().length > 0) {
      return Response.json(
        { ok: false, code: "SPAM_DETECTED", message: "Submission rejected by spam filter." },
        { status: 400 }
      );
    }
  }

  const schema = getSchemaForDivision(division);
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "_form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return Response.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please review the highlighted fields.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const cleanData = { ...(parsed.data as Record<string, unknown>) };
  delete cleanData[HoneypotFieldName];

  const delivery = await deliverInquiryEmail(division, cleanData);
  const status = delivery.ok ? 200 : delivery.code === "EMAIL_NOT_CONFIGURED" ? 503 : 502;

  return Response.json(delivery, { status });
}

