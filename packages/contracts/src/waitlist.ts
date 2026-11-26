import { z } from "zod";
import { emailSchema, phoneSchema } from "./common";

export const waitlistSignupInput = z.object({
  name: z.string().trim().min(2).max(80),
  email: emailSchema,
  phone: phoneSchema,
  source: z.string().trim().max(60).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Consent is required to join the list" }),
  }),
});
export type WaitlistSignupInput = z.infer<typeof waitlistSignupInput>;

export const waitlistVerifyInput = z.object({
  leadId: z.string().uuid(),
  code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit code"),
});
export type WaitlistVerifyInput = z.infer<typeof waitlistVerifyInput>;

export const leadStatus = z.enum(["pending", "verified", "unsubscribed"]);
export type LeadStatus = z.infer<typeof leadStatus>;

export const lead = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string(),
  phone: z.string(),
  status: leadStatus,
  source: z.string().nullable(),
  createdAt: z.string(),
  verifiedAt: z.string().nullable(),
});
export type Lead = z.infer<typeof lead>;

export const leadListQuery = z.object({
  q: z.string().trim().max(120).optional(),
  status: leadStatus.optional(),
  limit: z.coerce.number().int().min(1).max(200).default(50),
  offset: z.coerce.number().int().min(0).default(0),
});
export type LeadListQuery = z.infer<typeof leadListQuery>;

export const leadListResult = z.object({
  items: z.array(lead),
  total: z.number(),
});
export type LeadListResult = z.infer<typeof leadListResult>;
