import { z } from "zod";

const AppEnvSchema = z.enum(["development", "staging", "production"]);

function emptyToUndefined(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  return trimmed.length === 0 ? undefined : trimmed;
}

function getAppEnvMode(): z.infer<typeof AppEnvSchema> {
  const raw =
    process.env.APP_ENV ??
    (process.env.VERCEL_ENV === "production"
      ? "production"
      : process.env.VERCEL_ENV === "preview"
        ? "staging"
        : process.env.NODE_ENV === "production"
          ? "production"
          : "development");
  return AppEnvSchema.catch("development").parse(raw);
}

function getVercelEnvUrl(): string | undefined {
  const host =
    emptyToUndefined(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    emptyToUndefined(process.env.VERCEL_URL);
  return host ? `https://${host}` : undefined;
}

const PublicEnvSchema = z.object({
  appEnv: AppEnvSchema,
  siteUrl: z.url(),
  groupUrl: z.url(),
  consultantUrl: z.url(),
  courierUrl: z.url(),
  transportUrl: z.url(),
  gaMeasurementId: z.string().optional(),
  gscVerification: z.string().optional(),
  whatsapp: z.object({
    group: z.string().optional(),
    consultant: z.string().optional(),
    courier: z.string().optional(),
    transport: z.string().optional(),
  }),
});

export type PublicEnv = z.infer<typeof PublicEnvSchema>;

/**
 * Validates and returns public ecosystem URLs and non-sensitive tracking IDs.
 * Explicit NEXT_PUBLIC_*_URL vars always take precedence; initial Vercel deploys fall back
 * to Vercel system URL env vars unless APP_ENV=production strictly enforces all 5 URLs.
 */
export function getPublicEnv(defaultLocalSiteUrl = "http://localhost:3000"): PublicEnv {
  const appEnv = getAppEnvMode();
  const isDev = appEnv === "development";
  const strictProd = process.env.APP_ENV === "production";
  const vercelUrl = getVercelEnvUrl();

  const resolvedSiteUrl =
    emptyToUndefined(process.env.NEXT_PUBLIC_SITE_URL) ??
    vercelUrl ??
    (isDev ? defaultLocalSiteUrl : undefined);

  const fallbackCrossSite = strictProd ? undefined : resolvedSiteUrl;

  return PublicEnvSchema.parse({
    appEnv,
    siteUrl: resolvedSiteUrl,
    groupUrl:
      emptyToUndefined(process.env.NEXT_PUBLIC_GROUP_URL) ??
      (isDev ? "http://localhost:3000" : fallbackCrossSite),
    consultantUrl:
      emptyToUndefined(process.env.NEXT_PUBLIC_CONSULTANT_URL) ??
      (isDev ? "http://localhost:3001" : fallbackCrossSite),
    courierUrl:
      emptyToUndefined(process.env.NEXT_PUBLIC_COURIER_URL) ??
      (isDev ? "http://localhost:3002" : fallbackCrossSite),
    transportUrl:
      emptyToUndefined(process.env.NEXT_PUBLIC_TRANSPORT_URL) ??
      (isDev ? "http://localhost:3003" : fallbackCrossSite),
    gaMeasurementId: emptyToUndefined(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
    gscVerification: emptyToUndefined(process.env.NEXT_PUBLIC_GSC_VERIFICATION),
    whatsapp: {
      group: emptyToUndefined(process.env.NEXT_PUBLIC_GROUP_WHATSAPP),
      consultant: emptyToUndefined(process.env.NEXT_PUBLIC_CONSULTANT_WHATSAPP),
      courier: emptyToUndefined(process.env.NEXT_PUBLIC_COURIER_WHATSAPP),
      transport: emptyToUndefined(process.env.NEXT_PUBLIC_TRANSPORT_WHATSAPP),
    },
  });
}

const ServerEnvSchema = z.object({
  emailProvider: z.enum(["none", "resend", "smtp"]).default("none"),
  resendApiKey: z.string().optional(),
  emailFrom: z.string().optional(),
  recipients: z.object({
    group: z.string().optional(),
    consultant: z.string().optional(),
    courier: z.string().optional(),
    transport: z.string().optional(),
  }),
  smtp: z.object({
    host: z.string().optional(),
    port: z.coerce.number().int().positive().default(587),
    user: z.string().optional(),
    pass: z.string().optional(),
  }),
});

export type ServerEnv = z.infer<typeof ServerEnvSchema>;

/**
 * Validates server-only email delivery configuration. Never call from Client Components.
 */
export function getServerEnv(): ServerEnv {
  return ServerEnvSchema.parse({
    emailProvider: emptyToUndefined(process.env.EMAIL_PROVIDER) ?? "none",
    resendApiKey: emptyToUndefined(process.env.RESEND_API_KEY),
    emailFrom: emptyToUndefined(process.env.EMAIL_FROM),
    recipients: {
      group: emptyToUndefined(process.env.GROUP_INQUIRY_TO),
      consultant: emptyToUndefined(process.env.CONSULTANT_INQUIRY_TO),
      courier: emptyToUndefined(process.env.COURIER_INQUIRY_TO),
      transport: emptyToUndefined(process.env.TRANSPORT_INQUIRY_TO),
    },
    smtp: {
      host: emptyToUndefined(process.env.SMTP_HOST),
      port: emptyToUndefined(process.env.SMTP_PORT) ?? 587,
      user: emptyToUndefined(process.env.SMTP_USER),
      pass: emptyToUndefined(process.env.SMTP_PASS),
    },
  });
}
