import { z } from "zod";
import type { DivisionId } from "@apex/content";

const phonePattern = /^[+0-9()\-\s]{6,25}$/;

export const HoneypotFieldName = "companyWebsiteFax" as const;

export const BaseInquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.email("Please enter a valid email address.").max(160),
  phone: z
    .string()
    .trim()
    .optional()
    .refine((val) => !val || phonePattern.test(val), "Please enter a valid phone number."),
  [HoneypotFieldName]: z.string().max(200).optional(),
});

export const GroupInquirySchema = BaseInquirySchema.extend({
  organization: z.string().trim().max(160).optional(),
  inquiryArea: z.string().trim().min(2, "Please select an inquiry focus.").max(120),
  message: z.string().trim().min(10, "Please provide brief inquiry context.").max(2000),
});

export const ConsultantInquirySchema = BaseInquirySchema.extend({
  phone: z
    .string()
    .trim()
    .min(6, "Please provide a contact phone or WhatsApp number.")
    .refine((val) => phonePattern.test(val), "Please enter a valid phone number."),
  applicantLocation: z.string().trim().min(2, "Please select your current market.").max(100),
  serviceInterest: z.string().trim().min(2, "Please select a service.").max(120),
  destinationCountry: z.string().trim().min(2, "Please select a destination country.").max(100),
  message: z.string().trim().min(10, "Please share brief inquiry details.").max(2000),
});

export const CourierInquirySchema = BaseInquirySchema.extend({
  phone: z
    .string()
    .trim()
    .min(6, "Please provide a contact phone number.")
    .refine((val) => phonePattern.test(val), "Please enter a valid phone number."),
  requestType: z.enum(["quote", "pickup", "general"]).default("quote"),
  pickupLocation: z.string().trim().min(2, "Please specify pickup location.").max(180),
  destination: z.string().trim().min(2, "Please specify destination.").max(180),
  shipmentCategory: z.string().trim().min(2, "Please select a shipment category.").max(120),
  approximateWeight: z.string().trim().max(80).optional(),
  dimensions: z.string().trim().max(100).optional(),
  preferredSchedule: z.string().trim().max(120).optional(),
  message: z.string().trim().max(2000).optional(),
});

export const TransportInquirySchema = BaseInquirySchema.extend({
  phone: z
    .string()
    .trim()
    .min(6, "Please provide a contact phone number.")
    .refine((val) => phonePattern.test(val), "Please enter a valid phone number."),
  companyName: z.string().trim().min(2, "Please enter your company or organization name.").max(160),
  pickupLocation: z.string().trim().min(2, "Please enter pickup location.").max(180),
  destination: z.string().trim().min(2, "Please enter destination.").max(180),
  cargoType: z.string().trim().min(2, "Please select a cargo type.").max(120),
  cargoDetails: z.string().trim().min(3, "Please provide approximate cargo details.").max(240),
  preferredSchedule: z.string().trim().max(120).optional(),
  message: z.string().trim().max(2000).optional(),
});

export function getSchemaForDivision(division: DivisionId) {
  switch (division) {
    case "group":
      return GroupInquirySchema;
    case "consultant":
      return ConsultantInquirySchema;
    case "courier":
      return CourierInquirySchema;
    case "transport":
      return TransportInquirySchema;
  }
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

export function checkRateLimit(
  key: string,
  maxRequests = 8,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();
  const existing = rateBuckets.get(key);

  if (!existing || existing.resetAt <= now) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

