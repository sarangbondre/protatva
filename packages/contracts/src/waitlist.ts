import { z } from "zod";
import { classifyContact } from "./common";

/**
 * One field. A mobile number or an email address — whichever the person
 * reaches for first. Nothing else is asked at this stage; a name is worth
 * asking for at the first order, not at the first glance.
 */
export const waitlistSignupInput = z.object({
  contact: z
    .string()
    .trim()
    .min(3)
    .max(120)
    .refine((v) => classifyContact(v) !== null, {
      message: "Enter a mobile number or an email address",
    }),
  source: z.string().trim().max(60).optional(),
});
export type WaitlistSignupInput = z.infer<typeof waitlistSignupInput>;

export const waitlistSignupResult = z.object({
  leadId: z.string().uuid(),
  channel: z.enum(["email", "sms"]),
  /** True when this contact was already on the list — not an error. */
  alreadyOnList: z.boolean(),
});
export type WaitlistSignupResult = z.infer<typeof waitlistSignupResult>;

/**
 * There is no verification step any more, so a lead is either on the list or
 * off it. Double opt-in, if it is ever wanted, adds a status rather than
 * changing these.
 */
export const leadStatus = z.enum(["subscribed", "unsubscribed"]);
export type LeadStatus = z.infer<typeof leadStatus>;

export const lead = z.object({
  id: z.string().uuid(),
  /** Null until we ask for it — the signup form does not. */
  name: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  status: leadStatus,
  source: z.string().nullable(),
  createdAt: z.string(),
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
